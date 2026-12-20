#!/usr/bin/env python3
"""Start the field guide locally or behind a reverse proxy."""
import argparse
from birding.console import message
import os
from pathlib import Path
import threading
import time
import webbrowser
import urllib.request


def main():
    parser = argparse.ArgumentParser(description=message("观鸟模拟器 · Python 服务器", "Birdwatching Simulator · Python server"))
    parser.add_argument("--host",default=os.environ.get("BIRD_HOST","127.0.0.1"),help=message("默认仅本机访问", "Bind address (local connections only by default)"))
    parser.add_argument("--port",type=int,default=int(os.environ.get("PORT","8746")),help=message("监听端口","Listening port"))
    parser.add_argument("--data",type=Path,help=message("持久数据目录", "Directory for persistent data"))
    parser.add_argument("--open",action="store_true",help=message("启动后在本机打开浏览器", "Open the local lobby on startup"))
    parser.add_argument("--secure",action="store_true",help=message("仅在 HTTPS 下发送登录 Cookie", "Send session cookies over HTTPS only"))
    parser.add_argument("--access-log",action="store_true",help=message("记录访问日志","Log requests"))
    args = parser.parse_args()
    if args.data:
        os.environ["BIRD_DATA"] = str(args.data.resolve())
    if args.secure:
        os.environ["BIRD_SECURE_COOKIE"]="1"
    import uvicorn
    if args.open:
        def visit():
            address = 'http://127.0.0.1:'+str(args.port)
            for _ in range(45):
                try:
                    with urllib.request.urlopen(address+'/healthz',timeout=1) as result:
                        if result.status==200:
                            webbrowser.open(address+'/')
                            return
                except OSError:
                    pass
                time.sleep(.24)
        threading.Thread(target=visit,daemon=True).start()
    uvicorn.run("birding.app:app",host=args.host,port=args.port,access_log=args.access_log,
                server_header=False, log_level="info" if args.access_log else "warning",timeout_keep_alive=10, ws="websockets",ws_max_size=1024,ws_max_queue=4,
                ws_ping_interval=15,ws_ping_timeout=20,ws_per_message_deflate=False)


if __name__=="__main__":
    main()
