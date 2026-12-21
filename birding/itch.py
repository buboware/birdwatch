"""An opt-in presence link between the packaged HTML game and the website.

A one-use code grants only a short-lived seat in the shared reserve. Website
credentials, account recovery and confirmation of posts stay on the site.
Guests get disposable names and never create database accounts.
"""
import asyncio
from contextlib import closing
import logging
import re
import secrets
import sqlite3
import time

from fastapi import WebSocket, WebSocketDisconnect

from . import usage
from .storage import allow, digest, now, write

ORIGIN = 'https://html-classic.itch.zone'
HOST = 'bird.fuse.science'
NAMES = ('Finch', 'Swift', 'Robin', 'Kite', 'Kea', 'Wren', 'Jay', 'Lark',
         'Osprey', 'Falcon', 'Swan', 'Owl')
# This is a random, tab-scoped counter key, not a login or an avatar id.
HELLO = re.compile(r'v1/(live|solo)/([01])/([0-9a-f]{24})(?:/([0-9a-f]{48}))?')
ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
PAIR = re.compile(r'v1/link/(['+ALPHABET+']{10})')
MANAGE = re.compile(r'v1/(check|unlink)/([0-9a-f]{48})')
MAX_CLIENTS = 384
MAX_PER_IP = 12
log = logging.getLogger(__name__)


def setup(db):
    db.executescript("""
        CREATE TABLE IF NOT EXISTS itch_links (
            code BLOB PRIMARY KEY, session BLOB NOT NULL REFERENCES sessions(token) ON DELETE CASCADE,
            expires INTEGER NOT NULL, seat INTEGER NOT NULL CHECK(seat IN (0,1))
        ) WITHOUT ROWID;
        CREATE INDEX IF NOT EXISTS itch_links_expiry ON itch_links(expires);
    """)
    db.execute('DELETE FROM itch_links WHERE expires<=?', (now(),))


def issue(db, session):
    code = ''.join(secrets.choice(ALPHABET) for _ in range(10))
    key = digest(session)
    t = now()
    with write(db):
        db.execute('DELETE FROM itch_links WHERE expires<=? OR (session=? AND seat=0)', (t, key))
        db.execute('INSERT INTO itch_links VALUES (?,?,?,0)', (digest(code), key, t+120_000))
    return {'code':code}


def redeem(store, code, host):
    with closing(store.connect()) as db:
        if not allow(db, 'itch-link-try:'+host, 16, 300):
            return None
        with write(db):
            t = now()
            link = db.execute("""DELETE FROM itch_links
                WHERE code=? AND seat=0 AND expires>? RETURNING session""", (digest(code),t)).fetchone()
            if not link:
                return None
            user = db.execute("""SELECT u.name,u.public_id,s.expires FROM users u
                JOIN sessions s ON s.user_id=u.id WHERE s.token=? AND s.expires>?""",
                (link[0],t)).fetchone()
            if not user:
                return None
            key = secrets.token_hex(24)
            expires = min(user['expires'], t+6*3_600_000)
            db.execute('INSERT INTO itch_links VALUES (?,?,?,1)', (digest(key),link[0],expires))
            return {'ticket':key, 'name':user['name'], 'id':user['public_id'], 'expires':expires}


def identify(store, ticket):
    with closing(store.connect()) as db:
        t = now()
        return db.execute("""SELECT u.id,u.name,u.public_id FROM users u
            JOIN sessions s ON s.user_id=u.id JOIN itch_links i ON i.session=s.token
            WHERE i.code=? AND i.seat=1 AND i.expires>? AND s.expires>?""",
            (digest(ticket),t,t)).fetchone()


def revoke(store, ticket):
    with closing(store.connect()) as db:
        db.execute('DELETE FROM itch_links WHERE code=? AND seat=1', (digest(ticket),))


async def handshake(ws, store, text, host):
    pair = PAIR.fullmatch(text)
    if pair:
        info = await asyncio.to_thread(redeem, store, pair[1], host)
        await ws.send_json({'link':info})
    else:
        command = MANAGE.fullmatch(text)
        if not command:
            await ws.close(1008)
            return
        action, ticket = command.groups()
        if action == 'unlink':
            await asyncio.to_thread(revoke, store, ticket)
            await ws.send_json({'ok':True})
        else:
            user = await asyncio.to_thread(identify, store, ticket)
            await ws.send_json({'linked':user['public_id'] if user else None})
    await ws.close(1000)


class Visit:
    """Meter only foreground play. Use server timestamps and merge reconnects."""
    def __init__(self, store, host, key, mode, linked=False):
        self.linked = linked
        self.store, self.host, self.key, self.mode = store, host, key, mode
        self.tab = secrets.token_hex(12)
        self.seq = 0
        self.active = False
        self.last = -1e5
        self.toggle = time.monotonic()
        self.credit = 6

    def write(self, action):
        try:
            with closing(self.store.connect()) as db:
                usage.pulse(db, self.host, self.key, self.tab, self.seq, action,
                            itch=self.mode, linked=self.linked)
        except sqlite3.Error:
            log.warning("Could not record a game interval", exc_info=True)

    async def control(self, text):
        now = time.monotonic()
        self.credit = min(6, self.credit+(now-self.toggle)*2)-1
        self.toggle = now
        if self.credit < 0:
            return False
        await self.update(text=='+')
        return True

    async def update(self, active):
        now = time.monotonic()
        if active == self.active:
            if not active or now-self.last < 12:
                return
            action = 'pulse'
        else:
            action = 'start' if active else 'stop'
            self.active = active
        self.last = now
        self.seq += 1
        await asyncio.to_thread(self.write, action)


def install(app, store, reserve):
    # The shared reserve and this admission counter use the same event loop.
    clients = {}
    names = set()

    def admit(host):
        with closing(store.connect()) as db:
            return allow(db, 'itch-connect:'+host, 80, 60)

    @app.websocket('/ws/itch')
    async def guest(ws: WebSocket):
        host = ws.client.host if ws.client else '-'
        if (ws.headers.getlist('origin') != [ORIGIN]
                or ws.headers.get('host', '').lower() != HOST
                or ws.scope.get('query_string')
                or clients.get(host, 0) >= MAX_PER_IP
                or sum(clients.values()) >= MAX_CLIENTS):
            await ws.close(1008)
            return
        clients[host] = clients.get(host, 0)+1
        visit = name = None
        try:
            if not await asyncio.to_thread(admit, host):
                await ws.close(1008)
                return
            await ws.accept()
            packet = await asyncio.wait_for(ws.receive(), timeout=7)
            if packet['type'] == 'websocket.disconnect':
                return
            text = packet.get('text') or ''
            hello = HELLO.fullmatch(text)
            if not hello:
                await handshake(ws, store, text, host)
                return
            mode, active, key, ticket = hello.groups()
            user = None
            check = None
            if ticket:
                def check():
                    return identify(store, ticket)
                user = await asyncio.to_thread(check)
                if not user:
                    await ws.close(4003)
                    return
                key = user['public_id']
            visit = Visit(store, host, key, mode, bool(user))
            await visit.update(active == '1')
            if mode == 'live':
                if not user:
                    uid = -1-secrets.randbits(46)
                    while uid in reserve.players:
                        uid = -1-secrets.randbits(46)
                    # A space and '#' keep these distinct from registered names.
                    while not name or name in names:
                        name = secrets.choice(NAMES)+' #'+secrets.token_hex(2).upper()
                    names.add(name)
                    user = {'id':uid, 'name':name, 'public_id':secrets.token_hex(12)}
                await reserve.share(ws, user, identify=check, visit=visit)
            else:
                # Solo never receives a roster or sends a position.
                last, budget = time.monotonic(), 6
                verified = last
                while True:
                    packet = await asyncio.wait_for(ws.receive(), timeout=34)
                    if packet['type'] == 'websocket.disconnect':
                        return
                    now = time.monotonic()
                    budget = min(6, budget+(now-last)*2)-1
                    last = now
                    msg = packet.get('text')
                    if msg not in ('=', '+', '-') or budget < 0:
                        await ws.close(1008)
                        return
                    if check and now-verified > 20:
                        verified = now
                        if not await asyncio.to_thread(check):
                            await ws.close(4003)
                            return
                    await visit.update(visit.active if msg=='=' else msg=='+')
        except (WebSocketDisconnect, asyncio.TimeoutError, OSError):
            pass
        finally:
            if name:
                names.discard(name)
            clients[host] -= 1
            if not clients[host]:
                del clients[host]
            if visit:
                await visit.update(False)
