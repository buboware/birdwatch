"""Optional one-time import of the twelve original launch photographs.
This is a local deployment command. It never creates sessions, votes,
comments, view events or online positions.
"""
import argparse
from .console import message
from contextlib import closing
import json
from pathlib import Path
import secrets

from .storage import Store, write, now
from .uploads import clean_name

SOURCE = Path(__file__).with_suffix('')
BOOK = 'first-contact-01'


def import_prints(store):
    store.setup()
    with closing(store.connect()) as db, write(db):
        db.execute('CREATE TABLE IF NOT EXISTS imports (book TEXT PRIMARY KEY, imported INTEGER NOT NULL)')
        if db.execute('SELECT 1 FROM imports WHERE book=?', (BOOK,)).fetchone():
            return 0
        shots = json.loads((SOURCE/'sheets.json').read_text(encoding='utf-8'))
        members = {}
        for shot in shots:
            name = shot['name']
            if name not in members:
                # Never give a pre-existing account publications it didn't request.
                suffix = ''
                while True:
                    display, key = clean_name(name+suffix)
                    if not db.execute('SELECT 1 FROM users WHERE folded=?',(key,)).fetchone():
                        break
                    suffix = str(int(suffix or '1')+1)
                members[name] = db.execute("""INSERT INTO users(public_id,name,folded,created)
                    VALUES(?,?,?,?)""",(secrets.token_hex(12),display,key,now())).lastrowid
            code = shot['key']
            small,large = [(SOURCE/(code+'-'+suffix+'.webp')).read_bytes() for suffix in ('tile','full')]
            if any(blob[8:12]!=b'WEBP' for blob in (large,small)):
                raise ValueError('Invalid opening proof '+code)
            pid = db.execute("""INSERT INTO photos(owner,shot,created,title,note,subject,lens,mm,sun,portrait,version)
                    VALUES(?,?,?,?,?,?,'camera',?,?,0,?)""",
                    (members[name],BOOK+'-'+code,now(),shot['title'],shot['note'],shot['subject'],
                     shot['mm'],shot['sun'],secrets.token_hex(9))).lastrowid
            db.execute('INSERT INTO images(photo,tile,full) VALUES(?,?,?)',(pid,small,large))
        db.execute('INSERT INTO imports VALUES(?,?)',(BOOK,now()))
    return len(shots)


def main():
    p = argparse.ArgumentParser(description=message("一次性导入开服摄影作品", "Import the optional opening collection once"))
    p.add_argument('--data',type=Path,required=True)
    print(message("新增作品", "Photos added"),import_prints(Store(p.parse_args().data)))


if __name__ == '__main__':
    main()
