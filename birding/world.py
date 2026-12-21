"""One shared reserve per server. Only the anonymous 3 m visitation grid is durable."""
import asyncio
from collections import defaultdict
from contextlib import closing, suppress
from dataclasses import dataclass
import json
import logging
import math
import sqlite3
import time
from urllib.parse import urlsplit

from fastapi import WebSocket, WebSocketDisconnect
from .storage import write

GRID = 3
HALF_LIFE = 24 * 3600
HISTORY = 7 * HALF_LIFE
EXPIRY = 15
LOBBY_TTL = 34
log = logging.getLogger(__name__)


def same_site(ws):
    try:
        url = urlsplit(ws.headers.get('origin', ''))
        return (url.scheme in ('http', 'https') and bool(url.netloc) and
                url.netloc.lower() == ws.headers.get('host', '').lower() and
                ws.headers.get('sec-fetch-site') != 'cross-site')
    except ValueError:
        return False


def parse(raw):
    """Feet, bearing, head angle, crouch, tool, lifted, flying, vx/vz, gait, jump/climb,
    then the FPV viewpoint when flying. Never accept a client-supplied id or name."""
    if not isinstance(raw, str) or len(raw) > 400:
        return
    try:
        a = json.loads(raw)
        if (not isinstance(a, list) or len(a) not in (13, 16) or
                any(type(n) not in (int, float) or not math.isfinite(n) or abs(n) > 1e9 for n in a)):
            return
        if not (-10000 <= a[1] <= 10000 and abs(a[3]) <= 3.15 and abs(a[4]) <= 1.58
                and 0 <= a[5] <= 1 and a[6] in (1, 2, 3, 4) and a[7] in (0, 1)
                and a[8] == (len(a) == 16) and (not a[8] or a[6] == 3)
                and abs(a[9]) <= 10 and abs(a[10]) <= 10 and abs(a[11]) <= 6.29
                and a[12] in (0, 1, 2)):
            return
        return [round(n, 3) for n in a]
    except (ValueError, OverflowError, RecursionError):
        return


@dataclass
class Walker:
    uid: int
    name: str
    costume: int
    state: list | None = None
    updated: float = 0
    sample: float = 0
    point: tuple | None = None


def flush(store, increments, stamp, prune=False):
    with closing(store.connect()) as db, write(db):
        # This is a sum of decaying weights, independent of player identity.
        for (x, z), value in increments.items():
            row = db.execute('SELECT weight,stamp FROM paths WHERE x=? AND z=?', (x,z)).fetchone()
            if row:
                value += row[0] * .5 ** (max(0,stamp-row[1])/HALF_LIFE)
            db.execute('INSERT OR REPLACE INTO paths VALUES (?,?,?,?)', (x,z,min(value,9999),stamp))
        if prune:
            db.execute('DELETE FROM paths WHERE stamp<?', (stamp-HISTORY,))


def query(store, bounds, stamp, step):
    left, right, top, bottom = bounds
    with closing(store.connect()) as db:
        rows = db.execute("""SELECT x,z,weight,stamp FROM paths
          WHERE x BETWEEN ? AND ? AND z BETWEEN ? AND ? AND stamp>=?""", (*bounds,stamp-HISTORY))
        tiles = defaultdict(float)
        for x,z,v,t in rows:
            tiles[x//step,z//step] += v * .5 ** (max(0,stamp-t)/HALF_LIFE)
    return tiles


class Reserve:
    def __init__(self, store):
        self.store = store
        self.players = {}
        # Tab -> last heartbeat. Lobby visitors never acquire coordinates.
        self.visits = {}
        self.checked = 0.
        self.pending = defaultdict(float)
        self.task = None

    def open(self):
        self.task = asyncio.create_task(self.save())

    async def close(self):
        if self.task:
            self.task.cancel()
            with suppress(asyncio.CancelledError):
                await self.task
        await self.commit()

    async def commit(self, prune=False):
        if not self.pending and not prune:
            return
        batch, self.pending = self.pending, defaultdict(float)
        try:
            await asyncio.to_thread(flush, self.store, batch, int(time.time()), prune)
        except sqlite3.Error:
            for tile, n in batch.items():
                self.pending[tile] += n
            log.warning('无法写入活动热力图，将重试。', exc_info=True)

    async def save(self):
        n = 0
        while True:
            await asyncio.sleep(5)
            # Do not lose an in-flight batch when stopping Uvicorn.
            work = asyncio.create_task(self.commit(n % 720 == 0))
            try:
                await asyncio.shield(work)
            except asyncio.CancelledError:
                await work
                raise
            n += 1

    def active(self):
        threshold = time.monotonic() - EXPIRY
        return [p for p in self.players.values() if p.state and p.updated > threshold]

    def visit(self, uid, tab):
        now = time.monotonic()
        tabs = self.visits.setdefault(uid, {})
        tabs[tab] = now
        if len(tabs)>16:
            tabs.pop(min(tabs,key=tabs.get))

    def leave(self, uid, tab):
        tabs = self.visits.get(uid)
        if tabs:
            tabs.pop(tab,None)
            if not tabs:
                del self.visits[uid]

    def population(self, live):
        now = time.monotonic()
        if now-self.checked >= 1:
            self.checked = now
            old = [(uid,tab) for uid,tabs in self.visits.items()
                   for tab,t in tabs.items() if now-t>LOBBY_TTL]
            for uid,tab in old:
                self.leave(uid,tab)
        return len(self.visits) + sum(p.uid not in self.visits for p in live)

    def observe(self, p, a, now):
        p.state = a
        p.updated = now
        if now-p.sample < 1 and p.point:
            return
        x,z = a[0],a[2]
        old = p.point
        d = math.hypot(x-old[0],z-old[1]) if old else 0
        if old and d < .8 and now-p.sample < 24:
            return
        p.sample, p.point = now, (x,z)
        # Interpolate footsteps, never connect teleports or trace the drone's path.
        steps = math.ceil(d/1.8) if .8 <= d < 8 else 1
        weight = .22 if old and d < .8 else 1 / steps
        for i in range(steps):
            xx = x+(old[0]-x)*i/steps if i else x
            zz = z+(old[1]-z)*i/steps if i else z
            self.pending[math.floor(xx/GRID),math.floor(zz/GRID)] += weight

    async def density(self, x, z, radius, heat):
        live = self.active()
        if not heat:
            return {'online':self.population(live)}
        bounds = tuple(math.floor(n/GRID) for n in (x-radius,x+radius,z-radius,z+radius))
        step = max(1,math.ceil(radius/(GRID*34)))
        values = await asyncio.to_thread(query,self.store,bounds,int(time.time()),step)
        left,right,top,bottom = bounds
        for (i,j),n in self.pending.items():
            if left <= i <= right and top <= j <= bottom:
                values[i//step,j//step] += n
        counts = defaultdict(int)
        for p in live:
            i,j = math.floor(p.state[0]/GRID),math.floor(p.state[2]/GRID)
            if left <= i <= right and top <= j <= bottom:
                counts[i//step,j//step] += 1
        side = step*GRID
        tiles = [[(i+.5)*side,(j+.5)*side,round(v,2),counts.pop((i,j),0)]
                 for (i,j),v in values.items() if v >= .02]
        for (i,j), n in counts.items():
            tiles.append([(i+.5)*side,(j+.5)*side,0,n])
        return {'online':self.population(live),'cell':side,'tiles':tiles}

    def frame(self, owner):
        active = self.active()
        # Use the optical centre in drone mode so people below the aircraft remain visible.
        a = owner.state
        x,z = (a[13],a[15]) if a[8] else (a[0],a[2])
        reach = 266 if a[8] else 132
        near = []
        for other in active:
            if other is owner:
                continue
            q = other.state
            if (q[0]-x)**2+(q[2]-z)**2 <= reach**2:
                near.append([other.uid,other.name,other.costume,q[:13]])
        return [self.population(active),near]

    async def exchange(self, ws: WebSocket, identify):
        if not same_site(ws):
            await ws.close(1008)
            return
        user = await asyncio.to_thread(identify)
        if not user:
            await ws.close(1008)
            return
        await ws.accept()
        await self.share(ws, user, identify=identify)

    async def share(self, ws, user, *, identify=None, visit=None):
        # Callers establish either a validated local account or a new guest.
        p = Walker(user['id'],user['name'],int(user['public_id'][:4],16)%12)
        check = time.monotonic()
        budget = 12
        last, previous = check, None
        try:
            await ws.send_json({'self':[p.uid,p.name,p.costume]})
            while True:
                packet = await asyncio.wait_for(ws.receive(),timeout=EXPIRY+4)
                if packet['type']=='websocket.disconnect':
                    return
                now = time.monotonic()
                budget = min(12,budget+(now-last)*16)-1
                last = now
                text = packet.get('text')
                if visit and text in ('+', '-') and budget >= 0:
                    if not await visit.control(text):
                        await ws.close(1008)
                        return
                    continue
                a = p.state if text == '=' else parse(text)
                if budget<0 or not a:
                    await ws.close(1008)
                    return
                if p.state and self.players.get(p.uid) is not p:
                    await ws.close(4001)
                    return
                if visit:
                    await visit.update(visit.active)
                if identify and now-check>20:
                    check = now
                    if not await asyncio.to_thread(identify):
                        await ws.close(4003)
                        return
                self.players[p.uid] = p
                self.observe(p,a,now)
                frame = self.frame(p)
                # Still photographers exchange one-byte heartbeats. No need to send
                # a second copy of the names, clothes or pose of an idle group.
                message = ws.send_text('=') if frame == previous else ws.send_json(frame)
                await asyncio.wait_for(message, timeout=4)
                previous = frame
        except (WebSocketDisconnect,asyncio.TimeoutError,OSError):
            pass
        finally:
            if self.players.get(p.uid) is p:
                del self.players[p.uid]
