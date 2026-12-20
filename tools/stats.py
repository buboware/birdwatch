#!/usr/bin/env python3
"""Read an hourly report from the live Birdwatch database using only the standard library."""
import argparse
import csv
from datetime import datetime, timedelta, timezone
from io import StringIO
import json
import os
from pathlib import Path
import sqlite3
import sys
import time
from contextlib import closing

ROOT = Path(__file__).resolve().parents[1]
HOUR = 3600000


def summarize(db, hours=168, offset=8, as_of=None):
    """One consistent read snapshot. No network address, account or session leaves SQLite."""
    stamp = time.time_ns() // 1000000 if as_of is None else as_of
    zone = timezone(timedelta(hours=offset))
    def when(ms):
        return datetime.fromtimestamp(ms/1000,zone).isoformat(timespec='seconds')
    try:
        boot = db.execute('SELECT started FROM usage_since WHERE id=1').fetchone()[0]
    except (sqlite3.OperationalError, TypeError) as err:
        raise ValueError('Start the updated server once to initialize the hourly counters.') from err
    end = stamp - stamp%HOUR
    start = max(boot-boot%HOUR, end-(hours-1)*HOUR)
    if start>end:
        raise ValueError('The server clock is earlier than the first recorded hour.')
    samples = {row[0]: row[1:] for row in db.execute(
        'SELECT hour,unique_ips,page_views,players,play_ms,avg_seconds FROM usage_hourly '
        'WHERE hour BETWEEN ? AND ?', (start,end))}
    # Both content tables already contain timestamps. Count new activity only
    # during the measured interval. Exclude built-in prints from publications.
    lower = max(boot,start)
    signups = dict(db.execute('SELECT created/? AS h,count(*) FROM users '
                              'WHERE created BETWEEN ? AND ? GROUP BY h',(HOUR,lower,stamp)))
    uploads = dict(db.execute('SELECT created/? AS h,count(*) FROM photos '
                              'WHERE owner IS NOT NULL AND created BETWEEN ? AND ? GROUP BY h',
                              (HOUR,lower,stamp)))
    rows=[]
    for t in range(start,end+HOUR,HOUR):
        ips,views,players,duration,average=samples.get(t,(0,0,0,0,0))
        rows.append(dict(hour=when(t),unique_ips=ips,page_views=views,players=players,
                         play_ms=duration,avg_seconds=average,signups=signups.get(t//HOUR,0),
                         uploads=uploads.get(t//HOUR,0),partial=t<boot or t==end))
    periods={}
    for length in sorted({1,min(hours,24),min(hours,168),hours}):
        block=rows[-length:]
        since=end-(len(block)-1)*HOUR
        count=db.execute('SELECT count(DISTINCT player) FROM usage_players '
                         'WHERE hour BETWEEN ? AND ?',(since,end)).fetchone()[0]
        total=sum(x['play_ms'] for x in block)
        periods[str(length)]=dict(players=count,play_ms=total,
            avg_seconds=round(total/1000/count,2) if count else 0,
            peak_ips=max(x['unique_ips'] for x in block),
            **{k:sum(x[k] for x in block) for k in ('page_views','signups','uploads')})
    return dict(started=when(boot),updated=when(stamp),offset=offset,periods=periods,rows=rows)


def read(data, hours=168, offset=8):
    path=Path(data).expanduser().resolve()/'observatory.db'
    if not path.is_file():
        raise ValueError('Database not found: '+str(path))
    with closing(sqlite3.connect(path.as_uri()+'?mode=ro',uri=True,timeout=8)) as db:
        db.execute('BEGIN')
        return summarize(db,hours,offset)


def as_csv(report):
    data=StringIO(newline='')
    writer=csv.writer(data)
    writer.writerow(['小时开始（含时区）','不同 IP','首页打开次数','游玩人数','总游玩秒数',
                     '人均游玩秒数','新增账号','发布作品','非完整小时'])
    for row in report['rows']:
        writer.writerow([row['hour'],row['unique_ips'],row['page_views'],row['players'],
                         row['play_ms']/1000,row['avg_seconds'],row['signups'],row['uploads'],
                         '是' if row['partial'] else '否'])
    return data.getvalue()


def as_html(report):
    template=Path(__file__).with_name('stats.html').read_text(encoding='utf8')
    logo=(ROOT/'static'/'mark.svg').read_text(encoding='utf8')
    return template.replace('__BIRD_MARK__',logo).replace('__USAGE_DATA__',json.dumps(report))


def table(report):
    lines=['Hour                      Unique IPs  Views  Players  Total min  Avg min  Signups  Posts']
    for r in report['rows']:
        lines.append(f"{r['hour']} {r['unique_ips']:10} {r['page_views']:6} {r['players']:8}"
                     f" {r['play_ms']/60000:10.2f} {r['avg_seconds']/60:8.2f}"
                     f" {r['signups']:8} {r['uploads']:6}" + (' *' if r['partial'] else ''))
    lines.append('Started '+report['started']+'   Updated '+report['updated']+'   * partial hour')
    return '\n'.join(lines)+'\n'


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--data',type=Path,default=os.environ.get('BIRD_DATA',ROOT/'data'))
    parser.add_argument('--hours',type=int,default=24,help='Number of calendar hours including this one')
    parser.add_argument('--offset',type=int,default=8,help='Whole-hour UTC offset (default +8)')
    parser.add_argument('--format',choices=['table','json','csv','html'],default='table')
    parser.add_argument('--out',type=Path,help='Private file outside static/ (default stdout)')
    args=parser.parse_args()
    if not 1<=args.hours<=24*366*5 or not -12<=args.offset<=14:
        parser.error('Invalid hour count or UTC offset.')
    if args.out and (args.out.resolve().is_relative_to((ROOT/'static').resolve())
                     or args.out.resolve()==(args.data/'observatory.db').resolve()):
        parser.error('Choose a private output path outside static/, separate from the database.')
    try:
        report=read(args.data,args.hours,args.offset)
    except (ValueError,sqlite3.Error) as err:
        parser.error(str(err))
    render={'json':json.dumps,'table':table,'csv':as_csv,'html':as_html}[args.format]
    content=render(report)
    if args.out:
        args.out.write_bytes(content.encode('utf-8-sig' if args.format=='csv' else 'utf8'))
    else:
        sys.stdout.buffer.write(content.encode('utf8'))


if __name__=='__main__':
    main()
