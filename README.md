<div align="center">

<img src="static/mark.svg" width="60" alt="">

# Birdwatching Simulator

[简体中文](README.zh-CN.md)　 · 　English

Watch the riverbank for a night heron. Or follow the sound of falling water and catch an eagle-owl in the first light of day.

[**Play in your browser**](https://bird.fuse.science/?lang=en)　 · 　[Controls](#controls)　 · 　[Host a world](docs/DEPLOY.en.md)　 · 　[Behind the lens](docs/FIELD.en.md)

<a href="https://bird.fuse.science/?lang=en"><img width="100%" src="docs/images/dawn.jpg" alt="A Eurasian Eagle-Owl on a mossy branch in soft evening light"></a>

**暮色回眸**　/　Eurasian Eagle-Owl

</div>

## Your first morning at Twin Falls

Choose a username and start at dawn. Follow the river, raise your binoculars and scan the branches just above the water. If a bird takes off, give it a moment. It might land closer to you.

<p align="center"><img src="docs/images/valley.gif" width="100%" alt="In-game footage of the river and mist at Twin Falls"></p>

Drag the contour map to explore, then tap a river bend or ridge to set out from there. Pick a time of day and choose **Online** to meet other photographers or **Solo** to head out on your own.

<img src="docs/images/lobby-en.jpg" width="100%" alt="The starting point, light settings, activity map and photo leaderboard in the lobby">

On your first visit, the game loads about 5.3 MB of essential assets. It waits for the full set by default. Choose **Play now** to start exploring while the finer detail in the feathers, bark and rocks downloads.

The interface opens in your browser’s preferred language. Switch between English and Chinese on the welcome screen, in the lobby or in the pause menu. Your browser remembers the choice. Published photos keep their original titles in both languages. Bird names follow your language setting.

## Controls

<table>
<tr>
<td width="25%" valign="top"><img width="100%" src="docs/images/touch-en.jpg" alt="Phone in portrait orientation with the movement stick and Use button"></td>
<td width="75%" valign="top"><img width="100%" src="docs/images/camera-en.jpg" alt="Camera viewfinder, focus and zoom controls"><br><img width="100%" src="docs/images/flight-en.jpg" alt="FPV drone controls on a phone in landscape orientation"></td>
</tr>
</table>

**On a phone**, move with the left stick and swipe on the right to look around. Pick your gear, then tap **Use** at the bottom right. Pinch or drag the zoom slider to frame a shot. The drone puts throttle and yaw on the left stick, pitch and roll on the right.

**With a keyboard and mouse**, press `2` and right-click to raise the camera. Start wide, use the wheel to zoom in, click to focus and press Space for the shot.

| Action | Control |
| --- | --- |
| Walk, run, crouch | `W A S D`, `Shift`, `C` |
| Look around, release the pointer | Click and move the mouse, `Esc` |
| Jump or climb | Space |
| Binoculars, camera, FPV drone, thermal imager | `1`, `2`, `3`, `4` |
| Use or put away gear | Right-click |
| Drone throttle and yaw | `W S` and `A D` |
| Drone pitch and roll | Move the mouse vertically and horizontally |
| Shutter, album, pause | Space, `B`, `P` |
| Change light, adjust mist, hide controls, toggle sound | `L`, `V`, `H`, `M` |
| Return to start, go to the river | `R`, `T` |

## The moment you press the shutter

The browser remembers the lens, light, viewpoint and the pose of each bird. You can keep flying. When you open your album, the game develops the shot. The camera, thermal imager and drone all share one album.

<img src="docs/images/album-en.jpg" width="100%" alt="A Peregrine Falcon skims the river in a photo open in the field album">

- **Keep a copy.** Press `B` to browse your shots and export your favourites in 8K. Clearing site data removes local captures, so export them before switching devices.
- **Enter the rankings.** Choose **Publish** on one of your photos. Add a title if you like. Only the display copy is uploaded, and only after you confirm. In the lobby, browse **For you**, **Latest** or **Popular** to find, like and comment on other birders’ work.
- **Share an idea.** Open **Feedback** to read what others have posted. Sign in to leave a message or delete your own. Everyone can read this panel, so keep sign-in codes and contact details private.
- **Return on another device.** Generate a sign-in code from your profile and keep it somewhere safe. It restores access to your account and published photos. Your private album stays in the original browser.

| [![Swan Geese in the sun](docs/images/autumn-small.jpg)](docs/images/autumn.jpg) | [![Two Long-tailed Tits](docs/images/whisper-small.jpg)](docs/images/whisper.jpg) | [![An eagle-owl in cool light](docs/images/night-small.jpg)](docs/images/night.jpg) |
| :---: | :---: | :---: |
| 雁过斜阳 · Swan Goose | 枝头私语 · Long-tailed Tit | 蓝调时刻 · Eurasian Eagle-Owl |

## Run it locally

Download and unpack [the project](https://github.com/buboware/birdwatch/archive/refs/heads/main.zip). Install Python 3.10 or later. On macOS you can open `双击启动.command`, and on Windows use `start-windows.bat`. You can also start the server from the project directory.

```sh
python3 start.py
```

Open [the local lobby](http://127.0.0.1:8746/?lang=en). The first run may need internet access to install Python dependencies. The repository includes a built client, bird models, materials and sample shots. The browser renders the world using WebGL 2.

| To… | Start here |
| --- | --- |
| Set up HTTPS and backups | [Hosting guide](docs/DEPLOY.en.md) |
| Change the rivers, plumage or camera | [Code and rendering guide](docs/FIELD.en.md) |
| Find the asset files and attribution | [Model mirror](https://github.com/buboware/birdwatch-assets) · [Credits](CREDITS.txt) |

If you enjoyed your time in the valley, give [Birdwatching Simulator](https://github.com/buboware/birdwatch) a star on GitHub.
