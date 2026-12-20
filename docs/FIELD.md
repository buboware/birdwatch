# 一张照片是怎样拍下来的

[English](FIELD.en.md)
## 溪流和落脚点

地图和场景都调用 [terrain.js](../src/game/terrain.js)。主河道在双瀑下方逐渐展宽，两侧河谷使用有符号的世界坐标生成河床、支流和会合处。点地图时 [topography.js](../src/topography.js) 在附近寻找坡度与高度合适的位置，进入场景后再检查树木和岩石。

[waterMesh.js](../src/game/waterMesh.js) 沿下游方向逐行采样。相邻断面先合并覆盖区间，再用共享顶点生成三角形。支流入河时只有一层水面，近处的浅滩、水流和岩石尾流共用这套河床数据。穿越机用更大的显示范围和更疏的采样。

## 飞羽与光线

[specimens.js](../src/game/specimens.js) 读入物种网格与关节。[goose.js](../src/game/goose.js) 在颈椎至肩部铺设过渡羽，保留展翼时的连续轮廓。[plumes.js](../src/game/plumes.js) 和 [fieldSkin.js](../src/game/fieldSkin.js) 负责羽毛与表面着色。可以用相册的「雁过斜阳」「河谷雁阵」检查侧逆光下的颈肩衔接。

| [![雕鸮飞过瀑布](images/passage-small.jpg)](images/passage.jpg) | [![游隼](images/falcon-small.jpg)](images/falcon.jpg) | [![夜鹭](images/quiet-small.jpg)](images/quiet.jpg) |
| :---: | :---: | :---: |
| 欧亚雕鸮 | 游隼 | 夜鹭 |

## 快门记录

[archive.js](../src/game/archive.js) 按账号区分本机相册，优先使用 IndexedDB，保留压缩的数值状态。打开相册后，[gallery.js](../src/game/gallery.js) 选取记录，[darkroom.js](../src/game/darkroom.js) 按记录还原现场与机位。流动的水、雾和粒子根据记录的时间重建。8K 导出分块显影，横幅为 7680 × 4320，竖幅为 4320 × 7680。显卡、浏览器和场景版本的变化可能带来像素差异。

用户确认发布时，服务端校验并重编码长边 1440 像素的展示图，另外保存长边 720 像素的缩略图。排行榜先取小图。可以在 [uploads.py](../birding/uploads.py) 查看图片处理，在 [board.py](../birding/board.py) 查看推荐、热度与摄影师排名的计算。

## 联机与本机模式

[world.py](../birding/world.py) 将大厅访客和在场摄影师按账号合并。大厅标签页定期更新心跳，离开后撤销，意外关闭的记录会自动过期。大厅访客没有坐标。只有联机游玩才同步位置和装备，服务器把走过的区域累加到会随时间衰减的网格中。地图只展示近七天的聚合足迹。

同场可以互相看到人物、名称和穿越机。植被、光效和鸟类行为由各自浏览器计算，鸟群轨迹可能不同。离线模式不建立联机房间连接。首次联网完整加载一次离线模式后，在支持持久缓存的浏览器中等待页面缓存准备完成，便可断网重开。断网期间仍能拍照和看本机相册，联网后再发布。清理站点缓存或设备回收存储后需要重新下载。

## 界面的两种语言

[locale.js](../static/locale.js) 管理中英文字段、物种名和开服作品手记。首次访问会按浏览器首选语言决定界面。手动切换后，选择会保存在当前浏览器。链接可以带 `?lang=en` 或 `?lang=zh`。切换时大厅、场景和相册在原地更新，所有已发布作品的标题和精选照片的原题保留原文，即使标题恰好是鸟名。账号名称、玩家手记、评论和反馈也保留原文。

## 修改代码

Python 安装见 [部署指南](DEPLOY.md)。重建前端需要 Node.js 和 npm。仓库已提供构建后的文件。

```sh
npm ci
python3 tools/build.py
node --test tests/*.test.mjs
.venv/bin/python -m pip install -r requirements-test.txt
.venv/bin/python -m pytest -q tests
```

| 目录 | 内容 |
| --- | --- |
| [src/game](../src/game) | WebGL 场景、键鼠和触控、相机、飞行与相册 |
| [src/bake/ready](../src/bake/ready) | 官方相册的快门记录 |
| [static](../static) | 大厅模块、Prism 控件、已编译脚本与模型 |
| [templates](../templates) | 大厅 HTML 和已生成的游戏页 |
| [birding](../birding) | FastAPI 路由、房间、作品、登录和数据库 |
| [tests](../tests) | 用临时数据库和程序化地形进行回归检查 |

修改场景时编辑 `src/game` 中的源文件，修改大厅时编辑 `templates/index.html` 和 `static` 中的大厅模块。二者改完都运行 `python3 tools/build.py`，同时更新离线缓存版本。生成文件包括 `templates/play.html`、`static/scene.js`、`static/field-loader.js`、`static/terrain.js` 和 `static/field-worker.js`。

[depot.js](../src/depot.js) 管理基础包、高清队列、分段续传与校验。正式站可从固定版本的 [公开模型镜像](https://github.com/buboware/birdwatch-assets) 读取资源，失败后退回本站。自己部署默认从同源 `static/field` 和 `static/first` 加载。回环地址优先直接读取本地高清包。替换模型时需更新 `src/assets.json` 及文件内容摘要，安装 NumPy 和 Pillow 后执行 `python3 tools/first_light.py`，再运行构建与测试。

[返回项目](../README.zh-CN.md)
