"""SQLite persistence. Only the data directory is writable at runtime."""
import hashlib
import json
import os
import secrets
import sqlite3
import time
from contextlib import contextmanager
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
STATIC = ROOT/'static'
SCHEMA = """
CREATE TABLE IF NOT EXISTS users (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 public_id TEXT NOT NULL UNIQUE, name TEXT NOT NULL,
 folded TEXT NOT NULL UNIQUE, recovery_hash BLOB UNIQUE,
 created INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS sessions (
 token BLOB PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users ON DELETE CASCADE,
 expires INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS sessions_expiry ON sessions(expires);
CREATE TABLE IF NOT EXISTS photos (
 id INTEGER PRIMARY KEY AUTOINCREMENT, owner INTEGER REFERENCES users ON DELETE CASCADE,
 shot TEXT NOT NULL, edition TEXT UNIQUE, created INTEGER NOT NULL,
 title TEXT NOT NULL, note TEXT NOT NULL, subject TEXT NOT NULL,
 lens TEXT NOT NULL, mm INTEGER NOT NULL, sun INTEGER NOT NULL, portrait INTEGER NOT NULL,
 version TEXT NOT NULL, UNIQUE(owner,shot),
 CHECK ((edition IS NULL) != (owner IS NULL)));
CREATE INDEX IF NOT EXISTS photos_time ON photos(created DESC,id DESC);
CREATE INDEX IF NOT EXISTS photos_owner ON photos(owner,id DESC);
CREATE TABLE IF NOT EXISTS images (
 photo INTEGER PRIMARY KEY REFERENCES photos ON DELETE CASCADE, tile BLOB NOT NULL, full BLOB NOT NULL);
CREATE TABLE IF NOT EXISTS votes (
 user_id INTEGER NOT NULL REFERENCES users ON DELETE CASCADE,
 photo INTEGER NOT NULL REFERENCES photos ON DELETE CASCADE, created INTEGER NOT NULL,
 PRIMARY KEY(user_id,photo));
CREATE INDEX IF NOT EXISTS votes_photo ON votes(photo);
CREATE TABLE IF NOT EXISTS views (
 photo INTEGER NOT NULL REFERENCES photos ON DELETE CASCADE,
 viewer INTEGER NOT NULL REFERENCES users ON DELETE CASCADE,
 PRIMARY KEY(photo,viewer)) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS views_user ON views(viewer);
CREATE TABLE IF NOT EXISTS comments (
 id INTEGER PRIMARY KEY AUTOINCREMENT, photo INTEGER NOT NULL REFERENCES photos ON DELETE CASCADE,
 author INTEGER NOT NULL REFERENCES users ON DELETE CASCADE, body TEXT NOT NULL,
 reply INTEGER REFERENCES comments ON DELETE SET NULL, created INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS comments_photo ON comments(photo,id DESC);
CREATE INDEX IF NOT EXISTS comments_author ON comments(author,id DESC);
CREATE INDEX IF NOT EXISTS comments_reply ON comments(reply);
CREATE TABLE IF NOT EXISTS activity (
 id INTEGER PRIMARY KEY AUTOINCREMENT, recipient INTEGER NOT NULL REFERENCES users ON DELETE CASCADE,
 comment INTEGER NOT NULL REFERENCES comments ON DELETE CASCADE, seen INTEGER NOT NULL DEFAULT 0,
 UNIQUE(recipient,comment));
CREATE INDEX IF NOT EXISTS activity_owner ON activity(recipient,id DESC);
CREATE INDEX IF NOT EXISTS activity_unread ON activity(recipient,seen);
CREATE INDEX IF NOT EXISTS activity_comment ON activity(comment);
CREATE TABLE IF NOT EXISTS feedback (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 author INTEGER NOT NULL REFERENCES users ON DELETE CASCADE,
 body TEXT NOT NULL, created INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS feedback_author ON feedback(author);
CREATE TABLE IF NOT EXISTS traffic (
 bucket BLOB NOT NULL, period INTEGER NOT NULL, expires INTEGER NOT NULL, count INTEGER NOT NULL,
 PRIMARY KEY(bucket,period));
CREATE INDEX IF NOT EXISTS traffic_expiry ON traffic(expires);
CREATE TABLE IF NOT EXISTS paths (
 x INTEGER NOT NULL, z INTEGER NOT NULL, weight REAL NOT NULL, stamp INTEGER NOT NULL,
 PRIMARY KEY(x,z)) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS paths_stamp ON paths(stamp);
PRAGMA user_version=2;
"""


def now():
    return time.time_ns() // 1_000_000


def digest(value: str):
    return hashlib.sha256(value.encode('utf8')).digest()


@contextmanager
def write(db):
    db.execute("BEGIN IMMEDIATE")
    try:
        yield
        db.commit()
    except BaseException:
        db.rollback()
        raise


class Store:
    def __init__(self, directory=None):
        self.directory = Path(directory or os.environ.get('BIRD_DATA') or ROOT/'data').resolve()
        if self.directory.is_relative_to(STATIC):
            raise ValueError("数据目录必须位于 static 目录以外。")
        self.file = self.directory/'observatory.db'

    def connect(self):
        db = sqlite3.connect(self.file, timeout=8, isolation_level=None, check_same_thread=False)
        db.row_factory = sqlite3.Row
        db.execute('PRAGMA foreign_keys=ON')
        db.execute('PRAGMA synchronous=NORMAL')
        return db

    def setup(self):
        self.directory.mkdir(exist_ok=True, parents=True, mode=0o700)
        db = self.connect()
        try:
            db.execute("PRAGMA journal_mode=WAL")
            if db.execute('PRAGMA user_version').fetchone()[0] > 2:
                raise RuntimeError('数据库版本比服务器新，请更新服务器后启动。')
            db.executescript(SCHEMA)
            with write(db):
                # Ship real field prints as a cold start. No invented members, likes or comments.
                for row in json.loads((ROOT/'curation.json').read_text(encoding='utf-8')):
                    key = row['key']
                    if not all((STATIC/'photos'/f'{key}-{size}.webp').is_file() for size in ('tile', 'full')):
                        raise RuntimeError(f'样片资源缺失 {key}')
                    db.execute("""INSERT INTO photos
                      (shot,edition,created,title,note,subject,lens,mm,sun,portrait,version)
                      VALUES(?,?,0,?,'',?,'camera',?,?,0,?) ON CONFLICT(edition) DO UPDATE SET
                      title=excluded.title,subject=excluded.subject,mm=excluded.mm,sun=excluded.sun""",
                      (f'edition{key}',key,row['title'],row['subject'],row['mm'],row['sun'],key))
                db.execute('DELETE FROM sessions WHERE expires<?',(now(),))
                db.execute('DELETE FROM traffic WHERE expires<?',(now(),))
        finally:
            db.close()

    def connection(self):
        db = self.connect()
        try:
            yield db
        finally:
            db.close()


def allow(db, bucket: str, limit: int, seconds: int) -> bool:
    """Shared fixed-window limits. Neither network addresses nor tokens are stored here."""
    t = now()//1000
    period = t//seconds
    with write(db):
        mark = digest(bucket)
        db.execute('DELETE FROM traffic WHERE expires<?',(t*1000,))
        count = db.execute("""INSERT INTO traffic (bucket,period,expires,count) VALUES(?,?,?,1)
                           ON CONFLICT(bucket,period) DO UPDATE SET count=count+1 RETURNING count""",
                           (mark,period,(period+1)*seconds*1000)).fetchone()[0]
    return count <= limit


def token():
    return secrets.token_urlsafe(32)
