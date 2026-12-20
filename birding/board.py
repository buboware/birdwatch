"""Public read models and transparent, deterministic ranking for the field gallery."""
import math
from collections import Counter, OrderedDict
from threading import Lock
from .storage import now

# All totals use indexed lookups, without joining the full-resolution BLOB table.
SELECT = """
 SELECT p.*, COALESCE(u.name,'观鸟模拟器') AS author,
        (SELECT COUNT(*) FROM votes v WHERE v.photo=p.id) AS likes,
        (SELECT COUNT(*) FROM views v WHERE v.photo=p.id) AS views,
        (SELECT COUNT(*) FROM comments c WHERE c.photo=p.id) AS comments,
        (SELECT COUNT(DISTINCT author) FROM comments c
         WHERE c.photo=p.id AND c.author IS NOT p.owner) AS voices,
        EXISTS(SELECT 1 FROM votes v WHERE v.photo=p.id AND v.user_id=:uid) AS liked,
        EXISTS(SELECT 1 FROM comments c WHERE c.photo=p.id AND c.author=:uid) AS joined
 FROM photos p LEFT JOIN users u ON u.id=p.owner
"""
STARTER = ['14','15','03','18','19','04','16','10','22','02','06','20','08','01','24',
           '13','05','17','25','23','11','21','07','09','27','29','26','12','28']


def media(row, size):
    if row['edition']:
        return '/static/photos/'+row['edition']+'-'+size+'.webp'
    return f"/media/{row['id']}/{row['version']}/{size}.webp"


def public(row, uid):
    out = {k: row[k] for k in ('id','title','note','subject','lens','mm','sun','author','likes','views','comments','created')}
    out.update(liked=bool(row['liked']), official=bool(row['edition']),
               portrait=bool(row['portrait']), mine=row['owner']==uid,
               tile=media(row,'tile'), full=media(row,'full'))
    return out


def one(db, pid, uid):
    row = db.execute(SELECT+' WHERE p.id=:pid',dict(pid=pid,uid=uid)).fetchone()
    return public(row,uid) if row else None


def sequence(rows, uid, mode, stamp):
    """Time-decayed votes + unique non-author participants, with a personal exploration pass."""
    subjects, creators, cameras = Counter(), Counter(), Counter()
    for p in rows:
        weight = 2*p['liked']+p['joined']
        if weight and p['owner'] != uid:
            for word in set(p['subject'].split('与')):
                subjects[word] += weight
            if p['owner']:
                creators[p['owner']] += weight
            cameras[p['lens']] += weight

    cold = not subjects and not creators and not cameras

    def grade(p):
        age = max(0,(stamp-p['created'])/3_600_000) if p['created'] else 168
        love = p['likes'] + 1.6*p['voices']
        hot = math.log1p(love)/(1+age/52)**.74
        if mode == 'hot':
            return hot, p['created'], p['id']
        # Small cold-start editorial weight only when there are no personal signals.
        prior = (1-STARTER.index(p['edition'])/len(STARTER))*.299 if p['edition'] in STARTER else 0
        if cold and p['edition'] in STARTER[:2]:
            prior += .72
        subject = max(subjects[word] for word in p['subject'].split('与'))
        match = .94*math.tanh(subject/3)+.37*math.tanh(creators[p['owner']]/4)+.15*math.tanh(cameras[p['lens']]/5)
        score = hot*.89 + .87*math.exp(-age/60) + match + prior
        score -= .39*bool(p['liked'] or p['joined']) + .28*(p['owner']==uid)
        return score, p['created'], p['id']

    ordered = sorted(rows,key=grade,reverse=True)
    if mode == 'hot':
        return ordered
    # Interleave topics and photographers near the top, keeping relevance as a tiebreaker.
    chosen = []
    for i in range(min(48,len(ordered))):
        seen = chosen[-3:]
        def variety(p):
            score = grade(p)[0]
            score -= .67*sum(p['subject']==q['subject'] for q in seen)
            if p['owner']:
                score -= .48*sum(q['owner']==p['owner'] for q in seen)
            return score
        best = max(range(min(40,len(ordered))), key=lambda j: variety(ordered[j]))
        chosen.append(ordered.pop(best))
    return chosen+ordered


class PageOrder:
    """Freeze only the ID order for Load More. Counts and images are always fetched live."""
    def __init__(self):
        self.entries = OrderedDict()
        self.lock = Lock()
        self.length = 0

    def remember(self, key, ids):
        if len(ids)>100_000:
            return
        with self.lock:
            self.length -= len(self.entries.pop(key, ()))
            self.entries[key] = ids
            self.length += len(ids)
            while self.length>120_000 or len(self.entries)>240:
                self.length -= len(self.entries.popitem(last=False)[1])

    def get(self, key):
        with self.lock:
            return self.entries.get(key) if now()-key[2]<900_000 else None


def browse(db, uid, mode, offset, size, stamp, cache, author=None):
    stamp = stamp or now()
    args = dict(uid=uid, offset=offset, count=size+1, stamp=stamp)
    if mode in ('latest','mine','author'):
        args['author'] = author
        where = {'mine':' AND p.owner=:uid',
                 'author':' AND p.owner=(SELECT id FROM users WHERE folded=:author)'}.get(mode,'')
        rows = db.execute(SELECT+' WHERE p.created<=:stamp'+where+
                          ' ORDER BY p.created DESC, p.id DESC LIMIT :count OFFSET :offset',args).fetchall()
        more = len(rows)>size
        next_index = offset+min(size,len(rows))
    else:
        key = (uid,mode,stamp)
        ids = cache.get(key) if offset else None
        if ids is None:
            ranked = db.execute(SELECT+' WHERE p.created<=:stamp',args).fetchall()
            ranked = sequence(ranked,uid,mode,stamp)
            ids = tuple(row['id'] for row in ranked)
            rows = ranked[offset:offset+size]
            next_index = offset+len(rows)
            if next_index<len(ids):
                cache.remember(key,ids)
        else:
            rows,next_index = [],offset
            while len(rows)<size and next_index<len(ids):
                batch = ids[next_index:next_index+size-len(rows)]
                keys = ','.join(':k'+str(i) for i in range(len(batch)))
                params = {'uid':uid,**{'k'+str(i):pid for i,pid in enumerate(batch)}}
                current = {r['id']:r for r in db.execute(SELECT+' WHERE p.id IN ('+keys+')',params)}
                rows.extend(current[pid] for pid in batch if pid in current)
                next_index += len(batch)
        more = next_index<len(ids)
    return dict(items=[public(r,uid) for r in rows[:size]],more=more,stamp=stamp,next=next_index)


def stats(db, uid):
    row = db.execute("""SELECT (SELECT COUNT(*) FROM photos WHERE owner=:uid) AS works,
       (SELECT COUNT(*) FROM photos p JOIN votes v ON v.photo=p.id WHERE p.owner=:uid) AS likes,
       (SELECT COUNT(*) FROM photos p JOIN views v ON v.photo=p.id WHERE p.owner=:uid) AS views,
       (SELECT COUNT(*) FROM activity WHERE recipient=:uid AND seen=0) AS unread""",dict(uid=uid)).fetchone()
    return dict(row)


def comments(db, pid, uid, before, take=24):
    rows = db.execute("""SELECT c.id,c.body,c.author,c.created, u.name AS name, p.owner,
                         ru.name AS replyTo, prior.body AS quote
                         FROM comments c JOIN users u ON u.id=c.author JOIN photos p ON p.id=c.photo
                         LEFT JOIN comments prior ON prior.id=c.reply LEFT JOIN users ru ON ru.id=prior.author
                         WHERE c.photo=? AND c.id<? ORDER BY c.id DESC LIMIT ?""",(pid,before,take+1)).fetchall()
    return dict(items=[dict(id=r['id'],body=r['body'],name=r['name'],replyTo=r['replyTo'],quote=r['quote'],
                             created=r['created'],mine=r['author']==uid,owner=r['author']==r['owner'],
                             removable=uid in (r['author'],r['owner'])) for r in rows[:take]],more=len(rows)>take)


def inbox(db, uid, before, take=24):
    rows = db.execute("""SELECT a.id AS notice,a.seen,c.body,c.created AS posted,c.id AS reply,
                        p.id,p.title,p.subject,p.note,p.edition,p.version,p.owner,u.name
                        FROM activity a JOIN comments c ON c.id=a.comment JOIN photos p ON p.id=c.photo
                        JOIN users u ON u.id=c.author
                        WHERE a.recipient=? AND a.id<? ORDER BY a.id DESC LIMIT ?""",(uid,before,take+1)).fetchall()
    return dict(items=[dict(id=r['notice'],seen=bool(r['seen']),body=r['body'],created=r['posted'],comment=r['reply'],
                            photo=r['id'],mine=r['owner']==uid,name=r['name'],title=r['title'],
                            subject=r['subject'],note=r['note'],official=bool(r['edition']),tile=media(r,'tile')) for r in rows[:take]],more=len(rows)>take)


def photographers(db, uid, mode, offset, size):
    """Rank only people with a public photo. Count independent signals per work.
    Grouping views and likes in a single product join would inflate both totals.
    """
    order = 'views DESC, likes DESC' if mode=='views' else 'likes DESC, views DESC'
    rows = db.execute(f"""
      WITH sums AS (
        SELECT owner,COUNT(*) works,MIN(created) first,MAX(id) cover,
               SUM((SELECT COUNT(*) FROM votes v WHERE v.photo=p.id)) likes,
               SUM((SELECT COUNT(*) FROM views v WHERE v.photo=p.id)) views
        FROM photos p WHERE p.owner IS NOT NULL GROUP BY owner
      )
      SELECT s.owner,s.works,s.likes,s.views,u.name,p.id,p.version,p.edition
      FROM sums s JOIN users u ON u.id=s.owner JOIN photos p ON p.id=s.cover
      ORDER BY {order},s.first,s.owner LIMIT ? OFFSET ?""", (size+1,offset)).fetchall()
    items = []
    for rank,row in enumerate(rows[:size],offset+1):
        item = {k:row[k] for k in ('name','works','likes','views')}
        item.update(rank=rank,mine=row['owner']==uid,tile=media(row,'tile'))
        items.append(item)
    return dict(items=items,more=len(rows)>size,next=offset+len(items))
