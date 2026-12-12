# 网站图标

这份快照对应 2026 年 12 月 12 日仓库中的 [1,444 个网站](../data/sites.json)。其中 1,379 个条目有本地图标，覆盖全部 49 个推荐站点。多个入口可以共用一份文件。YouTube 频道单独使用频道名称缩写。

| 文件 | 用途 |
| --- | --- |
| [index.json](index.json) | 按网站 ID 查询原网址、相对路径和来源 |
| [svg/](svg/) | 424 份静态矢量图，包含单色品牌标志和网站图标 |
| [favicons/](favicons/) | 886 份网站小图标，统一为 16 至 64 像素的正方形 WebP |
| [resolve.mjs](resolve.mjs) | 供 Node.js 在构建时选择小型 SVG 或文字缩写 |

## 本地预览

| BBC News | 德国之声 | RFI | 纽约时报 | 端传媒 | 联合早报 | GitHub | YouTube |
| --- | --- | --- | --- | --- | --- | --- | --- |
| <img src="svg/bbc-com-zhongwen-simp.svg" width="32" alt="BBC News"> | <img src="svg/si-deutschewelle.svg" width="32" alt="DW"> | <img src="svg/rfi-fr-cn.svg" width="32" alt="RFI"> | <img src="svg/si-newyorktimes.svg" width="32" alt="NYT"> | <img src="svg/theinitium-com.svg" width="32" alt="端传媒"> | <img src="svg/zaobao-com-sg.svg" width="32" alt="联合早报"> | <img src="svg/si-github.svg" width="32" alt="GitHub"> | <img src="svg/si-youtube.svg" width="32" alt="YouTube"> |

## 在构建时使用

从仓库根目录运行以下 Node.js 示例，按需生成一个站点的图标。

```js
import { readFileSync } from "node:fs";
import { resolveLogo } from "./logos/resolve.mjs";

const sites = JSON.parse(readFileSync("data/sites.json", "utf8"));
const logo = resolveLogo(sites.find(site => site.id === "github-com"));
console.log(logo);
```

- 只有网站 ID 和网址都匹配，且 SVG 原文件不超过 4 KiB 时，才返回 `{ src }`。将其中的 data URI 放到图像的 `src` 属性中。若旁边已有站名，可设置 `alt=""`。启用内容安全策略的页面需要允许 `img-src data:` 才能显示。
- 其余情况返回 `{ text }`，可用 CSS 将文字置于色块中。新增站点、网址变更、WebP 及大 SVG 都采用这个回退。长列表也可直接调用 `monogram(site.name)`。
- 此快照有 444 个站点符合默认内嵌条件。内嵌会增加 HTML 体积，适合少量重点入口。无需把完整索引和图标库打包到浏览器，也无需向 CloudFront、GitHub 或其他站点单独请求图标。

## 来源与维护

`index.json` 中的 `file` 相对于本目录。41 个条目仅记录图标来源和许可信息，另有 24 个条目缺少可靠图标，这些条目的 `file` 均为 `null`。使用 `source` 核对出处，页面渲染时不要请求该地址。

| provider | 采集与处理方式 |
| --- | --- |
| simple-icons | 使用 [Simple Icons 16.40.0](https://github.com/simple-icons/simple-icons/tree/16.40.0/icons) 的路径和品牌色。用 `slug` 查找上游文件，`source` 指向上游记录的品牌来源。部分浅色标志改用深色单色版。 |
| site | 采集站点提供的 favicon 或触屏图标，精简 SVG 或转为 WebP。部分图标加了衬底或透明留白。 |
| google-s2 | 采集时由 Google 的 favicon 服务按公开域名补充。网站小图标可能代表同域的多个服务。 |
| commons | 从 Wikimedia Commons 获取 [BBC News](https://commons.wikimedia.org/wiki/File:BBC_News_2022_%28Alt%2C_boxed%29.svg)、[RFI](https://commons.wikimedia.org/wiki/File:RFI_logo_2013.svg) 和 [Financial Times](https://commons.wikimedia.org/wiki/File:Financial_Times_corporate_logo_%28pink%29.svg) 的标志，精简为静态 SVG。 |

网站目录可独立更新。补充图标时先核对站点身份、来源和使用条件，复用已有文件，更新索引和快照日期，再运行 `npm run validate`。校验会检查文件引用、重复内容、静态 SVG 的标签与属性、WebP 尺寸以及文字回退。此过程无需联网抓取图标。

## 权利说明

各标志和商标归相应权利人所有，仅用于网站识别。仓库的 MIT 许可证不涵盖第三方标志。请查阅各条目的来源、品牌指南和许可，缺少许可字段也不代表可以自由使用。另见 [Simple Icons 声明](https://github.com/simple-icons/simple-icons/blob/16.40.0/DISCLAIMER.md)及 [F-Droid 和 Have I Been Pwned 的署名与许可](notices/README.md)。
