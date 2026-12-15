# 云衡——面向关键业务保障的云原生智能算力调度系统

这是可编辑的离线前端，包含七步算法推演、四步总览、双芯片滚动和实验对照。数据来自保存的实验记录及模型复算。页面不会连接云服务器，也不会修改真实 CPU 配额。

## 文件导航

| --- | --- |
| 首页、导航、各页文案、表格结构 | index.html，按注释中的页面名搜索 |
| 首页布局、调度工作台、通用颜色 | css/page.css |
| 案例演示滚动、全局样式和旧版仿真 | css/showcase.css、css/base.css、css/replay.css |
| 双层网络图标、连线和 CPU 换核 | js/network.js、js/page.js |
| 七步推演标题、讲解和每步秒数 | js/walkthrough.js 开头的 stages 数组 |
| 推演图表、时间线和播放控件样式 | js/walkthrough.js、css/walkthrough.css |
| 四步总览、六个候选的交互和实验对比 | js/comparisons.js、css/comparisons.css |
| 双芯片造型、滚动、实验章节 | js/evidence.js、css/evidence.css |
| 页面路由、案例和仿真 | js/app.js、js/replay.js |
| 六项实验对照与逐组回放 | js/results.js、css/results.css、data/inference.js |
| 章节导航 | js/chapters.js、css/chapters.css |
| 硬件照片 | assets/，可用同名同格式文件替换 |
| 离线数据 | data/ecs.js、data/preview.js、data/replay.js、data/lab.js、data/inference.js |
| 页面提供下载的原始记录 | downloads/ |

数据文件采用普通 JavaScript 赋值，方便双击网页时直接读取。脚本按 index.html 底部的顺序加载。更换实验数据时，同步核对页面文案、演示中的算例和下载文件。模型预测与单轮容器回读的含义不同。


要分享单个离线网页，可在本目录打开终端，使用 Python 3.9 或更新版本执行以下命令，不需要第三方库。

```powershell
py -3 export.py
```

如果系统只有 python 命令，执行 `python export.py`。输出为 `dist/云衡-离线演示.html`，再次运行将更新该文件。请一直编辑源目录中的文件。新增资源请沿用现有标签格式，图片放在 assets/ 并从 HTML 引用，导出器不处理新增的 CSS 相对路径或外部链接。

## 素材与范围

沿用项目中的处理器原图和 Pexels 硬件照片，包括 Jimmy Chan 的 [处理器](https://www.pexels.com/photo/2105927/)、Sergei Starostin 的 [主板](https://www.pexels.com/photo/6636463/) 和 [机柜](https://www.pexels.com/photo/6466141/)、Brett Sayles 的 [服务器线缆](https://www.pexels.com/photo/2881233/)。芯片动画和连线通过代码绘制。

本目录是网页前端源码，不包含后端调度器、云端部署脚本或账号凭据。
