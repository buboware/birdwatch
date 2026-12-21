"""Public registration counts and playtime totals. Never include private identifiers."""
from datetime import datetime, timedelta, timezone
from functools import lru_cache
from html import escape
from string import Template

from .storage import ROOT, digest, now

HOUR = 3600000
ZONE = timezone(timedelta(hours=8))
PAGE = 50
# Imported gallery authors have reserved shot keys. User uploads use a numeric prefix.
MEMBERS = """FROM users WHERE id NOT IN
  (SELECT owner FROM photos WHERE owner IS NOT NULL AND shot GLOB 'first-contact-01-*')"""


@lru_cache(maxsize=1)
def template():
    return Template((ROOT / 'templates/status.html').read_text(encoding='utf-8'))


def render(db, period, page, lang):
    en = lang == 'en'
    def tr(zh, english):
        return english if en else zh

    stamp = now()
    def date(ms):
        return datetime.fromtimestamp(ms / 1000, ZONE)

    step, size = {'24h': (HOUR, 24), '7d': (24*HOUR, 7), '30d': (24*HOUR, 30)}[period]
    first = (stamp + 8*HOUR)//step - size + 1
    midnight = (stamp + 8*HOUR)//(24*HOUR)*24*HOUR - 8*HOUR
    db.execute('BEGIN')
    try:
        total, today = db.execute('SELECT count(*),count(CASE WHEN created>=? THEN 1 END) '
                                  + MEMBERS, (midnight,)).fetchone()
        pages = max(1, (total + PAGE - 1)//PAGE)
        page = min(pages, page)
        people = db.execute('SELECT name,public_id ' + MEMBERS + ' ORDER BY id DESC LIMIT ? OFFSET ?',
                            (PAGE, (page-1)*PAGE)).fetchall()
        # Use the same player key as usage.pulse for website and linked itch sessions.
        # Anonymous players have their own namespace and no registered username.
        keys = [digest('usage/'+row[1])[:16] for row in people]
        totals = {}
        if keys:
            marks = ','.join('?' for _ in keys)
            rows = db.execute(f"""SELECT player, sum(play_ms),
                count(DISTINCT (hour + 28800000) / 86400000)
                FROM usage_players WHERE player IN ({marks}) GROUP BY player""", keys)
            totals = {player:(ms, days) for player,ms,days in rows}
        counts = dict(db.execute('SELECT (created+?)/? AS bucket,count(*) ' + MEMBERS +
                                 ' AND created>=? GROUP BY bucket',
                                 (8*HOUR, step, first*step-8*HOUR)))
    finally:
        db.rollback()
    start = total - sum(counts.values())
    ticks = 4
    stride = max(1, (total-start+ticks-1)//ticks)
    low = max(0, total - ticks*stride)
    grid = []
    for i in range(ticks+1):
        y = 186 - i*40
        grid.append(f'<text x="42" y="{y+5}" text-anchor="end">{low+i*stride}</text>'
                    f'<path d="M54 {y}H628" stroke="#dce7e2" />')
    line, dots = [], []
    labels = set(range(size)) if size == 7 else {round(j*(size-1)/5) for j in range(6)}
    value = start
    for i in range(size):
        x = round(54+574*i/(size-1), 1)
        delta = counts.get(first+i, 0)
        value += delta
        y = round(186 - (value-low)*40/stride, 2)
        label = date((first+i)*step-8*HOUR).strftime('%H:%M' if step == HOUR else '%m/%d')
        line.append(f'{x},{y}')
        if i in labels:
            grid.append(f'<text x="{x}" y="215" text-anchor="middle">{label}</text>')
        if delta or i == size-1:
            dots.append(f'<circle cx="{x}" cy="{y}" r="5" fill="#08745d" stroke="white" stroke-width="2"/>')
        center = max(90, min(568,x))
        dots.append(f'<g class="point"><rect x="{x-10}" y="14" width="20" height="182" fill="transparent"/>'
                    f'<g class="tip" transform="translate({center} {y+15 if y<60 else y-41})">'
                    f'<rect x="-75" width="150" height="30" rx="7" fill="#123e33"/>'
                    f'<text y="20" text-anchor="middle" fill="white">{label} · {value} (+{delta})</text></g></g>')
    def link(p=page, span=period, code=lang):
        return f'/status?period={span}&amp;page={p}&amp;lang={code}'
    tabs = ''.join(f'<a href="{link(span=k)}" aria-current="{str(k==period).lower()}">{name}</a>'
                   for k,name in [('24h',tr('24 小时','24h')),('7d',tr('7 天','7d')),('30d',tr('30 天','30d'))])
    def duration(ms):
        if not ms:
            return '0' + tr(' 秒', 's')
        if ms < 1000:
            return '&lt;1' + tr(' 秒', 's')
        minutes, seconds = divmod(ms//1000, 60)
        hours, minutes = divmod(minutes, 60)
        if hours:
            return tr(f'{hours} 小时 {minutes} 分', f'{hours}h {minutes:02}m')
        if minutes:
            return tr(f'{minutes} 分 {seconds} 秒', f'{minutes}m {seconds:02}s')
        return tr(f'{seconds} 秒', f'{seconds}s')

    lines = []
    for row, key in zip(people, keys):
        ms, days = totals.get(key, (0, 0))
        lines.append(f'<tr><th scope="row"><bdi>{escape(row[0])}</bdi></th>'
                     f'<td>{duration(ms)}</td><td>{days:,}</td></tr>')
    names = ''.join(lines)
    if not names:
        names = '<tr><td colspan="3">'+tr('暂无注册玩家','No registrations yet')+'</td></tr>'
    nav = ''
    if pages > 1:
        if page > 1:
            nav += f'<a href="{link(page-1)}">{tr("上一页","Previous")}</a>'
        nav += f'<span>{page} / {pages}</span>'
        if page < pages:
            nav += f'<a href="{link(page+1)}">{tr("下一页","Next")}</a>'
    return template().substitute(
        lang=tr('zh-CN','en'), brand=tr('观鸟模拟器','Birdwatching Simulator'),
        title=tr('注册统计','Registrations'), home=tr('返回游戏','Back to game'),
        other=link(code=tr('en','zh')), toggle=tr('English','中文'),
        registered=tr('注册玩家','Registered players'), today=tr('今日新增','New today'),
        total=f'{total:,}', new=f'{today:,}', trend=tr('累计注册','Total registrations'),
        updated=date(stamp).strftime('%m/%d %H:%M'), refresh=tr('刷新','Refresh'),
        tabs=tabs, grid=''.join(grid), points=' '.join(line), dots=''.join(dots),
        list_title=tr('用户名','Usernames'), order=tr('按注册时间倒序','Newest first'),
        player=tr('玩家名','Player'), playtime=tr('累计时长','Total playtime'),
        days=tr('活跃天数','Days active'), names=names, nav=nav)
