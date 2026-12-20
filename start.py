"""Double-click launcher. The actual service is server.py."""
import json
import os
from pathlib import Path
import subprocess
import sys
import urllib.request
import webbrowser
from birding.console import message

ROOT = Path(__file__).resolve().parent
ADDRESS = 'http://127.0.0.1:8746'


def main():
    if sys.version_info < (3,10):
        print(message("需要 Python 3.10 或更高版本，建议 3.12 或 3.13。", "Python 3.10 or later is required. We recommend 3.12 or 3.13."))
        return 1
    os.chdir(ROOT)
    try:
        with urllib.request.urlopen(ADDRESS+'/healthz',timeout=1.5) as r:
            if json.load(r).get('service')=='birdwatch':
                print(message("观鸟模拟器已经启动。", "Birdwatching Simulator is already running."),ADDRESS)
                webbrowser.open(ADDRESS)
                return 0
    except (OSError, ValueError, AttributeError):
        pass
    py = ROOT/'.venv'/('Scripts/python.exe' if os.name=='nt' else 'bin/python')
    if not py.is_file():
        local_ok = subprocess.run([sys.executable,'-c','import websockets; from birding.app import app'],
                                  stderr=subprocess.DEVNULL).returncode==0
        if local_ok:
            py=Path(sys.executable)
        else:
            print(message("首次运行，正在本目录创建独立环境并安装 Python 依赖。", "First launch. Creating a virtual environment here and installing Python dependencies."),flush=True)
            subprocess.run([sys.executable,'-m','venv','.venv'],check=True)
    if py != Path(sys.executable) and subprocess.run(
        [str(py),'-c','import websockets; from birding.app import app'],
        stderr=subprocess.DEVNULL).returncode:
        subprocess.run([str(py),'-m','pip','install','-r','requirements.txt'],check=True)
    print(message("观鸟模拟器", "Birdwatching Simulator"),ADDRESS,message("\n运行时请保留这个窗口。按 Ctrl+C 停止。", "\nKeep this window open while playing. Press Ctrl+C to stop the server."),flush=True)
    os.execv(str(py),[str(py),'server.py','--host','127.0.0.1','--port','8746','--open'])


if __name__=='__main__':
    sys.exit(main())
