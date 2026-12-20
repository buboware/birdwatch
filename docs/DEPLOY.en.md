# Host a world

[简体中文](DEPLOY.md) · [Birdwatching Simulator](../README.md)

Players’ browsers draw the forest, animate the birds and develop the photos. The Python server handles accounts, the public gallery, feedback and live sessions. The prebuilt client runs on a small web server without Blender, Node.js or a server GPU.

## Start with Python

Use Python 3.10 or later and SQLite 3.35 or later. Run these commands in a terminal.

```sh
git clone https://github.com/buboware/birdwatch.git
cd birdwatch
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python server.py --host 127.0.0.1 --port 8746
```

On Windows, open `start-windows.bat` or run these commands in PowerShell from the project folder.

```powershell
py -3 -m venv .venv
.venv\Scripts\python.exe -m pip install -r requirements.txt
.venv\Scripts\python.exe server.py
```

Check [the lobby](http://127.0.0.1:8746/?lang=en) and [service health](http://127.0.0.1:8746/healthz). The first launch creates a database and loads the 29 field picks. Generate a sign-in code from your profile menu after signing in. Keep it private. Generating a new code replaces the old one.

| Option | Environment | Default |
| --- | --- | --- |
| `--host` | `BIRD_HOST` | `127.0.0.1` |
| `--port` | `PORT` | `8746` |
| `--data` | `BIRD_DATA` | `data` in the project folder |
| `--secure` | `BIRD_SECURE_COOKIE=1` | Off. Enable for HTTPS. |

To test a phone on a trusted local network, bind to `0.0.0.0` and visit the computer’s LAN address from the phone. For offline caching and service workers, use HTTPS or a loopback address. Set `BIRD_LANG=en` or `BIRD_LANG=zh` to override the language of the Python launcher and command help. The browser has its own language setting.

## HTTPS and multiplayer

1. Point a dedicated hostname at the server. Serve the game at the root of that hostname. Keep the data directory separate from the code.
2. Run `.venv/bin/python server.py --host 127.0.0.1 --port 8746 --secure --data /var/lib/birdwatch` with a service account that can write to the data directory.
3. Set the hostname in the [Caddy example](../deploy/Caddyfile.example). The proxy should support WebSocket connections, preserve the host and forwarded protocol, and allow request bodies of at least 4 MB. Keep source files, backups and database files private.
4. Test `/healthz` and sign-in through HTTPS. Join the same starting point from two browser profiles. Check the count, characters and names.

Use one Uvicorn process per world. Room state and lobby heartbeats live in that process. Multiple workers would need a shared store for presence. Keep the SQLite WAL database on persistent local storage. Plan for backups, free-space monitoring and moderation.

Anyone can read the **Feedback** panel. Posting requires an account. The server limits submissions per IP address per UTC day. Check that your trusted reverse proxy supplies the correct client address. People who share a public address also share the allowance.

## Docker Compose

```sh
docker compose up -d --build
docker compose logs --tail=40
```

Compose binds to `127.0.0.1:8746` on the host. The container runs as a non-root user and uses the `observations` volume for data. Once the proxy serves HTTPS, add `BIRD_SECURE_COOKIE=1` to `.env` beside the Compose file and recreate the container. Use `docker compose down` to stop the service. Adding `-v` deletes its named volume.

## Optional opening collection

To start with the same gallery as the demo, run this once against the service’s data directory.

```sh
.venv/bin/python -m birding.opening --data ./data
```

This creates four initial author profiles and imports twelve in-game photos. Running the import again skips a collection already in place. It adds no sessions, likes, views, comments, online players or activity data.

## Backups and updates

```sh
.venv/bin/python tools/backup.py /private/backups/birdwatch-01.db --data ./data
```

The backup tool takes a live SQLite snapshot and checks it for consistency. Use a new filename in a private directory. Keep both backups and the database out of version control. They contain accounts, session digests, published work, comments, feedback, interactions and aggregate activity.

Back up before upgrading. Keep the data directory, update the code and dependencies, restart and check `/healthz`. To restore, stop the service, put a copy of the snapshot in an empty folder as `observatory.db` and point `--data` there. Retain the original folder in case you need to roll back.

Private albums live in browser storage, scoped to the protocol, host and port. Ask players to export any photos they want to keep before changing the site address.

[Back to the project](../README.md)
