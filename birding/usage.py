"""Private hourly counters. Times are UTC milliseconds on the server clock."""
import hashlib
import ipaddress
import logging
import secrets
import sqlite3

from .storage import digest, now, write

HOUR = 3_600_000
# The client sends a pulse every 15 s. Allow one missed pulse and modest jitter.
MAX_GAP = 35_000
log = logging.getLogger(__name__)

SCHEMA = """
CREATE TABLE IF NOT EXISTS usage_since (
    id INTEGER PRIMARY KEY CHECK(id=1), started INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS usage_hours (
    hour INTEGER PRIMARY KEY,
    unique_ips INTEGER NOT NULL DEFAULT 0,
    page_views INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS usage_players (
    hour INTEGER NOT NULL, player BLOB NOT NULL, play_ms INTEGER NOT NULL,
    PRIMARY KEY(hour,player), CHECK(play_ms BETWEEN 1 AND 3600000)
) WITHOUT ROWID;
CREATE VIEW IF NOT EXISTS usage_hourly AS
    SELECT h.hour, h.unique_ips, h.page_views, count(p.player) AS players,
           coalesce(sum(p.play_ms),0) AS play_ms,
           coalesce(round(avg(p.play_ms)/1000.,2),0) AS avg_seconds
    FROM usage_hours h LEFT JOIN usage_players p ON h.hour=p.hour GROUP BY h.hour;

-- An account can play on the site and on itch in one hour. Store the
-- itch portion separately so neither the number of players nor time doubles.
CREATE TABLE IF NOT EXISTS usage_itch (
    hour INTEGER NOT NULL, player BLOB NOT NULL, joined INTEGER NOT NULL,
    PRIMARY KEY(hour,player)
) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS usage_itch_time (
    hour INTEGER NOT NULL, player BLOB NOT NULL, play_ms INTEGER NOT NULL,
    PRIMARY KEY(hour,player), CHECK(play_ms BETWEEN 1 AND 3600000)
) WITHOUT ROWID;
CREATE VIEW IF NOT EXISTS usage_itch_hourly AS
    SELECT i.hour, count(*) AS players, sum(i.joined) AS multiplayer,
           sum(t.play_ms) AS play_ms, round(avg(t.play_ms)/1000.,2) AS avg_seconds
    FROM usage_itch i JOIN usage_itch_time t USING (hour,player) GROUP BY i.hour;

-- Disposable deduplication data, kept apart from permanent counters.
CREATE TABLE IF NOT EXISTS usage_keys (
    hour INTEGER PRIMARY KEY, secret BLOB NOT NULL);
CREATE TABLE IF NOT EXISTS usage_seen (
    hour INTEGER NOT NULL REFERENCES usage_keys ON DELETE CASCADE,
    address BLOB NOT NULL, PRIMARY KEY(hour,address)
) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS usage_tabs (
    player BLOB NOT NULL, tab BLOB NOT NULL, seq INTEGER NOT NULL,
    stamp INTEGER NOT NULL, live INTEGER NOT NULL, PRIMARY KEY(player,tab)
) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS usage_tabs_time ON usage_tabs(stamp);
CREATE TABLE IF NOT EXISTS usage_spans (
    player BLOB NOT NULL, first INTEGER NOT NULL, last INTEGER NOT NULL,
    PRIMARY KEY(player,first)
) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS usage_spans_time ON usage_spans(last);
"""


def hour_of(t):
    return t - t % HOUR


def prune(db,t):
    db.execute('DELETE FROM usage_keys WHERE hour<?',(hour_of(t),))
    db.execute('DELETE FROM usage_tabs WHERE stamp<?',(t-120_000,))
    db.execute('DELETE FROM usage_spans WHERE last<?',(t-MAX_GAP,))


def setup(db):
    old = db.execute("SELECT sql FROM sqlite_master WHERE type='view' AND name='usage_itch_hourly'").fetchone()
    if old and 'usage_itch_time' not in old[0]:
        # The original guest-only client had no overlap with site accounts.
        with write(db):
            db.execute('DROP VIEW usage_itch_hourly')
            db.execute("""CREATE TABLE IF NOT EXISTS usage_itch_time (
                hour INTEGER NOT NULL, player BLOB NOT NULL, play_ms INTEGER NOT NULL,
                PRIMARY KEY(hour,player), CHECK(play_ms BETWEEN 1 AND 3600000)) WITHOUT ROWID""")
            db.execute("""INSERT OR IGNORE INTO usage_itch_time
                SELECT i.hour,i.player,p.play_ms FROM usage_itch i JOIN usage_players p USING (hour,player)""")
    db.executescript(SCHEMA)
    with write(db):
        t=now()
        db.execute('INSERT OR IGNORE INTO usage_since VALUES (1,?)',(t,))
        prune(db,t)


def navigation(request):
    # Cache bootstrap, prefetch, asset requests and health checks aren't visits.
    headers=request.headers
    purpose=headers.get('sec-purpose','')+' '+headers.get('purpose','')
    return (request.method=='GET' and
            headers.get('sec-fetch-dest','document')=='document' and
            'prefetch' not in purpose.lower())


def packed(host):
    try:
        ip=ipaddress.ip_address(host)
    except ValueError:
        return None
    if isinstance(ip,ipaddress.IPv6Address) and ip.ipv4_mapped:
        ip=ip.ipv4_mapped
    return ip.packed


def _visit(db,address,t,view=False):
    hour=hour_of(t)
    row=db.execute('SELECT secret FROM usage_keys WHERE hour=?',(hour,)).fetchone()
    if not row:
        prune(db,t)
        secret=secrets.token_bytes(32)
        db.execute('INSERT INTO usage_keys VALUES (?,?)',(hour,secret))
        db.execute('INSERT OR IGNORE INTO usage_hours(hour) VALUES (?)',(hour,))
    else:
        secret=row[0]
    added=0
    if address is not None:
        token=hashlib.blake2b(address,key=secret,digest_size=16).digest()
        added=db.execute('INSERT OR IGNORE INTO usage_seen VALUES (?,?)',(hour,token)).rowcount
    if view or added:
        db.execute('UPDATE usage_hours SET unique_ips=unique_ips+?,page_views=page_views+? WHERE hour=?',
                   (added,int(view),hour))


def visit(db,host,view=False):
    try:
        with write(db):
            _visit(db,packed(host),now(),view)
    except sqlite3.Error:
        # The page still opens if the statistics write fails.
        log.warning('Could not update the hourly visit count',exc_info=True)


def _credit(db,player,start,end,*,source=False):
    """Credit the union of confirmed play intervals, including overlapping tabs."""
    # The overlap window only has to cover the longest accepted pulse gap.
    # Keep a merged span until no later report can overlap it.
    stream=b'itch/'+player if source else player
    spans=db.execute("""SELECT first,last FROM usage_spans
                       WHERE player=? AND first<=? AND last>=?""",(stream,end,start)).fetchall()
    cursor=start
    while cursor<end:
        hour=hour_of(cursor)
        stop=min(end,hour+HOUR)
        overlap=sum(max(0,min(stop,b)-max(cursor,a)) for a,b in spans)
        fresh=stop-cursor-overlap
        if fresh>0:
            db.execute('INSERT OR IGNORE INTO usage_hours(hour) VALUES (?)',(hour,))
            table='usage_itch_time' if source else 'usage_players'
            db.execute(f"""INSERT INTO {table} VALUES(?,?,?)
                ON CONFLICT(hour,player) DO UPDATE SET play_ms=play_ms+excluded.play_ms""",
                       (hour,player,fresh))
        cursor=stop
    if spans:
        db.execute('DELETE FROM usage_spans WHERE player=? AND first<=? AND last>=?',(stream,end,start))
        start=min(start,min(a for a,b in spans))
        end=max(end,max(b for a,b in spans))
    db.execute('INSERT INTO usage_spans VALUES(?,?,?)',(stream,start,end))


def pulse(db,host,account,tab,seq,action,*,itch=None,linked=False):
    """Accept only server-timed intervals, never a duration from the browser."""
    player=digest(('usage/itch/' if itch and not linked else 'usage/')+account)[:16]
    tab=bytes.fromhex(tab)
    with write(db):
        t=now()
        prune(db,t)
        previous=db.execute('SELECT seq,stamp,live FROM usage_tabs WHERE player=? AND tab=?',
                            (player,tab)).fetchone()
        if previous and seq<=previous[0]:
            return
        if action!='stop' or previous:
            _visit(db,packed(host),t)
        if previous and previous[2] and action!='start' and 0<t-previous[1]<=MAX_GAP:
            _credit(db,player,previous[1],t)
            if itch:
                _credit(db,player,previous[1],t,source=True)
                for hour in range(hour_of(previous[1]),t,HOUR):
                    db.execute("""INSERT INTO usage_itch VALUES(?,?,?)
                        ON CONFLICT(hour,player) DO UPDATE SET joined=max(joined,excluded.joined)""",
                        (hour,player,int(itch=='live')))
        # Keep a short tombstone after stop so an older in-flight beat cannot reopen it.
        db.execute("""INSERT INTO usage_tabs VALUES (?,?,?,?,?)
           ON CONFLICT(player,tab) DO UPDATE SET seq=excluded.seq,stamp=excluded.stamp,
           live=excluded.live""",(player,tab,seq,t,int(action!='stop')))
