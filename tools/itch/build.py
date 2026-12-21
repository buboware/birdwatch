"""Build the playable HTML5 archive from source and a local set of model files.

Run npm ci, then python tools/itch/build.py [--assets /path/to/static].
The asset directory must contain field/ and first/ matching the manifests.
No network downloads or writes to the production web root are needed.
"""
import argparse
import hashlib
import json
import os
from pathlib import Path
import shutil
import subprocess
import tempfile
import zipfile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
STATIC = ROOT / 'static'
GAME = ROOT / 'src/game'


def bundle(entry, dest):
    binary = 'esbuild.cmd' if os.name == 'nt' else 'esbuild'
    candidates = (d / 'node_modules/.bin' / binary for d in (ROOT, ROOT.parent))
    exe = next((f for f in candidates if f.is_file()), None)
    if not exe:
        raise SystemExit('Run npm ci in the project first.')
    subprocess.run([str(exe), str(entry), '--bundle', '--minify', '--target=safari16',
                    '--define:import.meta.itch=true', '--legal-comments=inline', '--charset=utf8',
                    '--log-level=error', '--outfile=' + str(dest)], cwd=ROOT, check=True)


def read(path):
    return path.read_text(encoding='utf-8')


def shell(out):
    static = out / 'static'
    (static / 'prism').mkdir(parents=True)
    for src, name in [('main', 'scene'), ('loadArt', 'boot'), ('aerialWorker', 'air')]:
        bundle(GAME / (src + '.js'), static / (name + '.js'))
    bundle(HERE / 'menu.js', static / 'menu.js')
    bundle(ROOT / 'src/field-loader.js', static / 'field-loader.js')
    shutil.copyfile(ROOT / 'src/encoder.js', static / 'strips.js')
    shutil.copyfile(ROOT / 'src/assets.json', static / 'expedition.json')
    for name in ['language.css', 'prism/jelly.js', 'prism/fast.css', 'mark.svg']:
        shutil.copyfile(STATIC / name, static / name)
    strings = read(STATIC / 'locale.js').replace('Back to lobby', 'Main menu')
    strings = strings.replace('返回大厅', '返回主菜单')
    (static / 'locale.js').write_text(strings, encoding='utf-8')
    shutil.copyfile(ROOT / 'docs/images/dawn.jpg', static / 'dawn.jpg')
    for name in ['LICENSE', 'NOTICE', 'CREDITS.txt']:
        shutil.copyfile(ROOT / name, out / Path(name).with_suffix('.txt'))
    shutil.copyfile(HERE / 'menu.html', out / 'index.html')
    parts = [GAME / (name + '.css') for name in ['boot', 'camera', 'gear', 'album', 'online', 'touch']]
    css = '\n'.join(map(read, parts + [STATIC / 'gestures.css']))
    html = read(GAME / 'index.html').replace('/*lensCSS*/', css).replace('"/static/', '"static/')
    html = html.replace('</title>', '</title><link rel="icon" href="static/mark.svg">')
    html = html.replace('返回大厅', '返回主菜单')
    (out / 'field.html').write_text(html, encoding='utf-8')


def models(source, out):
    plan = json.loads(read(ROOT / 'src/depot.json'))
    parts = json.loads(read(ROOT / 'src/assets.json'))['parts']
    models = {
        'field': [(name, size, plan['hashes'][key]) for key, (name, size) in parts.items()],
        'first': [(d['file'], d['size'], d['hash']) for d in plan['first']],
    }
    for group, records in models.items():
        dest = out / 'static' / group
        dest.mkdir()
        for name, size, expected in records:
            if Path(name).name != name or not name.endswith('.bin'):
                raise ValueError('Invalid file name: ' + name)
            path = source / group / name
            if not path.is_file():
                raise SystemExit(f'Missing {path}. Supply the local model directory with --assets.')
            if path.stat().st_size != size or hashlib.sha256(path.read_bytes()).hexdigest() != expected:
                raise SystemExit(f'Asset does not match the manifest: {path}')
            shutil.copyfile(path, dest / name)


def validate(out):
    files = sorted(p for p in out.rglob('*') if p.is_file())
    if len(files) >= 1000:
        raise ValueError('The archive has too many entries.')
    for path in files:
        if path.suffix not in {'.html', '.js', '.json', '.bin', '.css', '.svg', '.jpg', '.txt'}:
            raise ValueError(path)
        if path.stat().st_size > 32_000_000:
            raise ValueError(f'Asset too large: {path}')
        if path.suffix in {'.html', '.js'}:
            text = read(path)
            for marker in ('/Users/', 'http://127.0.0.1', '/api/', 'raw.githubusercontent.com',
                           '"/static/', '/ws/field'):
                if marker in text:
                    raise ValueError(f'Unexpected site dependency {marker} in {path.name}')
    if read(out / 'static/scene.js').count('wss://bird.fuse.science/ws/itch') != 1:
        raise ValueError('The game must have one guest transport.')
    return files


def build():
    args = argparse.ArgumentParser(description=__doc__)
    args.add_argument('--assets', type=Path, default=STATIC)
    args.add_argument('--output', type=Path, default=ROOT / 'Birdwatching-Simulator.zip')
    opt = args.parse_args()
    dest = opt.output.resolve()
    if dest.suffix.lower() != '.zip':
        args.error('--output must be a zip file')
    dest.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix='itch-', dir=dest.parent) as tmp:
        out = Path(tmp) / 'public'
        shell(out)
        models(opt.assets, out)
        files = validate(out)
        archive = Path(tmp) / 'game.zip'
        with zipfile.ZipFile(archive, 'w', zipfile.ZIP_DEFLATED, compresslevel=5) as z:
            for path in files:
                z.write(path, path.relative_to(out).as_posix())
        with zipfile.ZipFile(archive) as z:
            if 'index.html' not in z.namelist() or z.testzip() is not None:
                raise ValueError('Invalid HTML game archive')
        archive.replace(dest)
        print(f'{dest} ({len(files)} files, {dest.stat().st_size:,} bytes)')


if __name__ == '__main__':
    build()
