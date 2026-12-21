"""Rebuild browser JS/CSS only. Server installations already contain the compiled files."""
import os
from pathlib import Path
import shutil
import subprocess

ROOT=Path(__file__).resolve().parents[1]
os.chdir(ROOT)
field=ROOT/'src'/'game'
target=ROOT/'static'
esbuild=next((d/'node_modules'/'.bin'/('esbuild.cmd' if os.name=='nt' else 'esbuild')
              for d in (ROOT,ROOT.parent) if (d/'node_modules'/'.bin').is_dir()),None)
if esbuild is None:
    raise SystemExit('Install the JS build tools first using npm ci.')


def build(file,out,extra=()):
    subprocess.run([str(esbuild),str(file),'--bundle','--minify','--legal-comments=inline',
                    '--target=safari16','--define:import.meta.itch=false','--charset=utf8','--outfile=static/'+out+'.js',*extra],check=True)


build(field/'main.js','scene')
build(field/'aerialWorker.js','air')
build(field/'loadArt.js','boot')
build('src/field-loader.js','field-loader')
build(field/'archive.js','local',['--format=esm'])
build('src/topography.js','terrain',['--format=esm'])
shutil.copy('src/assets.json',target/'expedition.json')
shutil.copy('src/encoder.js',target/'strips.js')
css='\n'.join((field/(name+'.css')).read_text(encoding='utf-8') for name in ['boot','camera','gear','album','online','touch'])
css+='\n'+(target/'gestures.css').read_text(encoding='utf-8')
html=(field/'index.html').read_text(encoding='utf-8').replace('/*lensCSS*/',css)
(ROOT/'templates'/'play.html').write_text(html,encoding='utf-8')


# The offline shell is fully versioned, including the two public HTML
# templates. Model buffers are already verified and cached by the loader.
import hashlib
import json
shell={'/':ROOT/'templates/index.html','/play?mode=offline':ROOT/'templates/play.html'}
for path in sorted(target.rglob('*')):
    rel=path.relative_to(ROOT).as_posix()
    if path.is_file() and path.name!='field-worker.js' and (
            path.parent==target and path.suffix in {'.css','.js','.svg','.json'} or
            path.parent==target/'prism' and path.suffix in {'.js','.css','.png'} or
            rel=='static/photos/14-full.webp'):
        shell['/'+rel]=path
worker=(ROOT/'src/field-worker.js').read_text(encoding='utf-8')
digest=hashlib.sha256(worker.encode('utf-8'))
for name,path in shell.items():
    digest.update(name.encode('utf-8'))
    digest.update(hashlib.sha256(path.read_bytes()).digest())
worker=worker.replace('__SHELL_NAME__',json.dumps('bird-shell-'+digest.hexdigest()[:20]))
worker=worker.replace('__SHELL_PATHS__',json.dumps(list(shell),indent=2))
(target/'field-worker.js').write_text(worker,encoding='utf-8')
