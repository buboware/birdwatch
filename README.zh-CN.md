<div align="center">

<img src="static/mark.svg" width="60" alt="">

# 观鸟模拟器

简体中文　 · 　[English](README.md)

在溪边等一只夜鹭，或带着长焦镜头，去找逆光飞过瀑布的雕鸮。

[**进入雨林**](https://bird.fuse.science/)　 · 　[操作手册](#怎么拍)　 · 　[自己开服](docs/DEPLOY.md)　 · 　[渲染与存档](docs/FIELD.md)

<a href="https://bird.fuse.science/"><img width="100%" src="docs/images/dawn.jpg" alt="一只欧亚雕鸮立在长满苔藓的枝头，回望镜头"></a>

**暮色回眸**　/　欧亚雕鸮

</div>

## 从双瀑出发

第一次进入时，界面会跟随浏览器的语言。可以在起始页、大厅或游戏暂停菜单切换中英文，浏览器会记住你的选择。鸟种名称随界面切换，已发布的作品保留原题。也可以直接打开[中文版](https://bird.fuse.science/?lang=zh)或[英文版](https://bird.fuse.science/?lang=en)。

取个名字，保留默认起点和晨光，点「进入游戏」。沿水声走到河边，先用望远镜扫一遍树枝，再看水面。鸟会停歇、起飞、捕食，有时等在原地比追过去更容易拍到。

<p align="center"><img src="docs/images/valley.gif" width="100%" alt="实际游戏录屏，晨雾里的双瀑和流动的溪水"></p>

想换一片林子，可以在大厅拖动等高线地图，点一下河湾或山脊。晨光、晴昼、暮色和月夜各有适合拍的光线。联机时能遇见其他摄影师，想独自行走就选「离线」。

<img src="docs/images/lobby.jpg" width="100%" alt="大厅里的等高线地图、时间选择、在线人数及作品和摄影师排行榜">

公网首次进场会先准备约 5.3 MB 的基础素材。默认等高清素材到齐再出发。想先走走，点「立即进入」，树皮、岩石、羽毛等细节会在后台陆续补齐。

## 怎么拍

<table>
<tr>
<td width="25%" valign="top"><img width="100%" src="docs/images/touch.jpg" alt="手机竖屏的行走摇杆和望远镜"></td>
<td width="75%" valign="top"><img width="100%" src="docs/images/camera.jpg" alt="长焦相机取景器和手动变焦"><br><img width="100%" src="docs/images/flight.jpg" alt="手机横屏，使用两支摇杆手动驾驶穿越机"></td>
</tr>
</table>

**手机**　左手推摇杆，右手划动环顾。选好装备，点右下角「使用」，双指捏合或拖动变焦条构图。穿越机用双摇杆，左手控制油门和偏航，右手控制俯仰和横滚。

**电脑**　按 `2`，右键举起相机。先用短焦找到鸟，滚轮拉近，单击对焦，按空格拍下这一刻。

| 动作 | 键鼠 |
| --- | --- |
| 走、跑、蹲下 | `W A S D`、`Shift`、`C` |
| 环顾、释放鼠标 | 单击后移动鼠标、`Esc` |
| 跳跃或攀爬 | 空格 |
| 望远镜、长焦相机、穿越机、热成像仪 | `1`、`2`、`3`、`4` |
| 举起、收起 | 右键 |
| 穿越机油门、偏航、俯仰与横滚 | `W S`、`A D`、鼠标上下与左右 |
| 快门、相册、暂停 | 空格、`B`、`P` |
| 换光线、切换雾量、隐藏界面、声音 | `L`、`V`、`H`、`M` |
| 归位、去河畔 | `R`、`T` |

## 相册里的那一秒

按下快门时，浏览器记住机位、焦距、时间、鸟的位置和姿态。飞行不会暂停。打开相册才开始显影，三种拍摄设备共用同一本相册。

<img src="docs/images/album.jpg" width="100%" alt="林间相册，游隼掠过碧潭和右侧的同组作品">

- **留在本机**　按 `B` 看照片，挑喜欢的导出 8K。清除站点数据会删除本机快门记录，换设备前记得导出。
- **分享一张**　在自己的照片下点「发布作品」，标题可留空。确认后才会上传展示图。大厅可以评论、点赞，按推荐、最新、最热查看作品。
- **提建议**　大厅的「反馈意见」可以查看大家的留言。登录后可以反馈问题，或删除自己的留言。这里是公开面板，请别粘贴登录码和个人联系方式。
- **换设备**　在头像菜单生成并保存登录码。它能找回账号和已发布作品。未发布的相册留在拍摄设备上。

| [![夕阳下的鸿雁](docs/images/autumn-small.jpg)](docs/images/autumn.jpg) | [![银喉长尾山雀](docs/images/whisper-small.jpg)](docs/images/whisper.jpg) | [![蓝色光影中的欧亚雕鸮](docs/images/night-small.jpg)](docs/images/night.jpg) |
| :---: | :---: | :---: |
| 雁过斜阳 · 鸿雁 | 枝头私语 · 银喉长尾山雀 | 蓝调时刻 · 欧亚雕鸮 |

## 在本机运行

下载 [完整项目](https://github.com/buboware/birdwatch/archive/refs/heads/main.zip) 并解压。安装 Python 3.10 或更高版本后，macOS 双击 `双击启动.command`，Windows 双击 `start-windows.bat`。也可以在项目目录执行以下命令。

```sh
python3 start.py
```

打开 [本机大厅](http://127.0.0.1:8746/)。首次运行可能需要联网安装 Python 依赖。仓库已包含编译好的网页、鸟类模型、地形材质和相册样片，普通 Python 服务器即可运行。游戏由浏览器通过 WebGL 2 渲染。

| 想做的事 | 从这里开始 |
| --- | --- |
| 自己部署、设置 HTTPS、备份 | [部署指南](docs/DEPLOY.md) |
| 修改河网、羽毛、相机，重新构建 | [场景与代码导览](docs/FIELD.md) |
| 查看模型资源及来源 | [模型镜像](https://github.com/buboware/birdwatch-assets) · [素材与依赖署名](CREDITS.txt) |

如果你喜欢这片雨林，欢迎在 GitHub 点个 **Star**。
