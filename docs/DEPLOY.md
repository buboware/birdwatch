# 自己开一片雨林

[English](DEPLOY.en.md)
模型、植被、相机与显影都在浏览器中运行。Python 进程提供网页、登录、相册发布和在线房间。运行现成版本无需安装 Blender、Node.js 或服务器显卡驱动。

## Python 启动

准备 Python 3.10 或更高版本、SQLite 3.35 或更高版本。下面的命令在仓库根目录执行。

```sh
git clone https://github.com/buboware/birdwatch.git
cd birdwatch
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python server.py --host 127.0.0.1 --port 8746
```

Windows 可以双击 `start-windows.bat`，或用 PowerShell 执行这些命令。

```powershell
py -3 -m venv .venv
.venv\Scripts\python.exe -m pip install -r requirements.txt
.venv\Scripts\python.exe server.py
```

打开 [大厅](http://127.0.0.1:8746/) 和 [健康检查](http://127.0.0.1:8746/healthz)。首次启动自动建库并载入 29 件官方作品。第一次登录后请在头像菜单生成登录码，保存到自己信任的位置。重新生成会使旧码失效。

| 命令行参数 | 环境变量 | 默认值 |
| --- | --- | --- |
| `--host` | `BIRD_HOST` | `127.0.0.1` |
| `--port` | `PORT` | `8746` |
| `--data` | `BIRD_DATA` | 项目根目录下的 `data` |
| `--secure` | `BIRD_SECURE_COOKIE=1` | 关闭，公网 HTTPS 部署时开启 |

用 `--host 0.0.0.0` 可以在受信任的局域网共享服务。手机访问时填写服务器在同一网络中的地址。断网重开依赖浏览器的 Service Worker 和缓存，使用 HTTPS 或本机回环地址测试。

## 公网与 HTTPS

1. 在服务器的私有数据目录外安放程序。域名指向这台主机，使用独立域名的根路径。
2. 启动 `.venv/bin/python server.py --host 127.0.0.1 --port 8746 --secure --data /var/lib/birdwatch`。运行账号需要对数据目录有读写权限。
3. 参照 [Caddy 示例](../deploy/Caddyfile.example) 替换域名。反向代理应支持 WebSocket，保留 Host 和转发协议，允许至少 4 MB 的请求体。仅将本服务端口转发给客户端，源码目录和数据目录应保持私有。
4. 验证 HTTPS 的 `/healthz` 和登录。用两个浏览器配置文件在同一地点联机，检查在线人数、人物和名字。

一个世界使用一个 Uvicorn 进程。在线房间和大厅心跳放在这个进程内，多进程部署前需先将这些状态迁移到共享服务。数据库使用 SQLite WAL，放在本地持久磁盘。公开运营时还要安排备份、磁盘监测、内容管理和用户支持。

反馈面板和评论使用同一个数据库。面板对访客公开，登录后才能留言。反馈服务按来源地址和 UTC 日期限流。使用反向代理时，先在代理端统一客户端地址，再检查应用识别到的来源。不同玩家共用一个出口时会共用限额。

## Docker Compose

```sh
docker compose up -d --build
docker compose logs --tail=40
docker compose down
```

Compose 默认绑定宿主机的 `127.0.0.1:8746`。容器用非特权账号运行，数据保存在 `observations` 卷。反向代理启用 HTTPS 后，在 Compose 所在目录的 `.env` 单独写入 `BIRD_SECURE_COOKIE=1` 再重建容器。保留数据卷，避免执行 `down -v`。

## 初始化作品

如果需要和演示站相同的开服画廊，可以在开服前执行一次以下命令。

```sh
.venv/bin/python -m birding.opening --data ./data
```

这一步创建 4 个初始作者，导入 12 张游戏内拍摄的作品。再次执行会跳过已经导入的整组作品。导入器不创建登录会话、点赞、浏览、评论、在线人数或地图足迹。日常部署可以跳过。`--data` 需与服务器配置一致。

## 备份、升级和恢复

```sh
.venv/bin/python tools/backup.py /private/backups/birdwatch-01.db --data ./data
```

备份使用 SQLite 在线快照和一致性校验。目标目录应为私有目录，文件名必须尚未使用。站点数据包含账号、会话摘要、公开作品、评论、反馈、互动与聚合足迹。不要把数据库或备份提交到仓库。

升级时先做备份，保留数据目录，更新程序和依赖，重新启动后检查 `/healthz`。恢复时停止服务，把备份复制到空目录，命名为 `observatory.db`，再通过 `--data` 指向新目录。原目录留作回退。

个人相册属于本机浏览器。协议、域名或端口改变后会进到另一个站点存储空间。迁站前应导出重要照片。

[返回项目](../README.zh-CN.md)
