# Behind the lens

[简体中文](FIELD.md) · [Birdwatching Simulator](../README.md)

## Where the streams meet

Both the contour map and the 3D scene use [terrain.js](../src/game/terrain.js). The main river widens below Twin Falls. The surrounding valleys use signed world coordinates to place their channels and tributaries. When a player taps the map, [topography.js](../src/topography.js) looks for a nearby patch with a suitable slope and elevation. A second pass in the scene checks for trees and rocks.

[waterMesh.js](../src/game/waterMesh.js) samples cross-sections downstream. It merges overlapping spans before triangulating them with shared vertices, so the water at a confluence has a single surface. Shoals, currents and wakes around rocks all use the same bed. The drone trades some sampling density for a longer view.

## Flight feathers

[specimens.js](../src/game/specimens.js) loads meshes and joints. [goose.js](../src/game/goose.js) adds feathers across the transition from neck to shoulders to keep the outline continuous as the wings extend. See [plumes.js](../src/game/plumes.js) and [fieldSkin.js](../src/game/fieldSkin.js) for shading. The field picks *雁过斜阳* and *河谷雁阵* show that transition in backlight.

| [![An eagle-owl banking in front of a waterfall](images/passage-small.jpg)](images/passage.jpg) | [![Peregrine Falcon in profile](images/falcon-small.jpg)](images/falcon.jpg) | [![Heron at the riverbank](images/quiet-small.jpg)](images/quiet.jpg) |
| :---: | :---: | :---: |
| Eurasian Eagle-Owl | Peregrine Falcon | Black-crowned Night Heron |

## Developing a photo

[archive.js](../src/game/archive.js) keeps a local album for each account, using IndexedDB where possible. It stores compressed numeric state at the shutter press. When [gallery.js](../src/game/gallery.js) opens a shot, [darkroom.js](../src/game/darkroom.js) reconstructs the scene and camera. The saved time drives the water, mist and particles. The 8K exporter renders in tiles, at 7680 × 4320 or 4320 × 7680. Different GPUs, browsers and scene versions can produce small pixel differences.

After a player confirms publication, the server validates and re-encodes the display copy with a long edge of 1440 pixels. It also stores a smaller 720-pixel preview for the leaderboard. See [uploads.py](../birding/uploads.py) for image handling and [board.py](../birding/board.py) for recommendations and rankings.

## Who is in the valley?

[world.py](../birding/world.py) counts each account once across the lobby and online game. Lobby tabs send regular heartbeats and withdraw them on exit. Old entries expire automatically. Lobby presence has no position. Only online sessions share position and equipment. The activity map aggregates visits into cells that fade over seven days.

Players in the same world see each other’s characters, names and drones. Each browser simulates the wildlife and lighting locally, so the flocks may take different paths. Solo play skips the multiplayer connection. To return without a network connection, load the full game in Solo once and let the browser finish caching it. In a browser with persistent cache support, you can shoot and review local photos offline, then publish once connected. Clearing site data or losing cached assets to storage pressure requires a fresh download.

## Language

[locale.js](../static/locale.js) holds interface copy, common names and notes from the opening collection. On first visit, the browser’s language preferences determine the interface. Players can change it at any time. A direct link with `?lang=en` or `?lang=zh` overrides the saved choice for that visit. Switching updates the lobby, game and album in place. All published titles, including field picks and titles that match a species name, keep their original spelling. Players’ names, comments, feedback and original field notes also stay in the language they wrote them in.

## Make a change

Start with the [Python setup](DEPLOY.en.md). Install Node.js and npm to rebuild the client.

```sh
npm ci
python3 tools/build.py
node --test tests/*.test.mjs
.venv/bin/python -m pip install -r requirements-test.txt
.venv/bin/python -m pytest -q tests
```

| Directory | Contents |
| --- | --- |
| [src/game](../src/game) | WebGL scene, keyboard and touch input, camera, flight and album |
| [src/bake/ready](../src/bake/ready) | Saved scene states for the field picks |
| [static](../static) | Lobby modules, Prism controls, compiled scripts and models |
| [templates](../templates) | Lobby HTML and generated game page |
| [birding](../birding) | FastAPI routes, rooms, gallery, accounts and storage |
| [tests](../tests) | Checks using temporary databases and procedural terrain |

Edit the scene in `src/game`. Edit the lobby in `templates/index.html` and the lobby modules under `static`. After either change, run `python3 tools/build.py` to update the offline cache version. Generated files include `templates/play.html`, `static/scene.js`, `static/field-loader.js`, `static/terrain.js` and `static/field-worker.js`.

[depot.js](../src/depot.js) manages the starter pack, HD queue, range requests and integrity checks. The public site can fetch a pinned release from the [asset mirror](https://github.com/buboware/birdwatch-assets) and fall back to the origin. Self-hosted copies use `static/field` and `static/first` by default. Loopback addresses prefer local HD assets. When replacing models, update the files and digests in `src/assets.json`. Install NumPy and Pillow, run `python3 tools/first_light.py`, then rebuild and test.

[Back to the project](../README.md)
