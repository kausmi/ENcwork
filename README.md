# ENcwork · 月行水上

> **当前版本：1.80**
>
> 👉 [下载最新版](https://github.com/kausmi/ENcwork/releases/latest)
>
> 1.80 新增：设置搜索（中文 / 全拼 / 首字母 / 别名，输入即出结果）、自定义拖动界面布局、快捷栏线路测速。

---

挂在教室大屏上的作业板。

一个 HTML 文件，双击就能开。作业、考勤、考试倒计时、节假日、时钟全在一屏里，数据只存在你自己的浏览器，不联网、不上传、不用注册。

---

## 为什么做这个

晚自习前，课代表在黑板上抄作业。粉笔灰、涂改、字迹潦草、擦不干净，后排同学眯着眼也看不清写的是哪科。

后来想，教室那块大屏天天亮着，为什么不用它。

于是有了 ENcwork：把黑板上的东西搬到屏上，字号可调、内容可改、不用擦。

---

## 下载

去 [Releases](https://github.com/kausmi/ENcwork/releases) 拿最新版。

|  | 完整版（OTTO） | 精简版（legacy） |
|---|---|---|
| 文件 | `ENcwork-otto-1.80.html` | `ENcwork-legacy-1.80.html` |
| 体积 | 约 5.1 MB | 约 4.7 MB |
| 主题 | 25 套 | 5 套 Material |
| 系统 | Win10 及以上 | Win7 / Win8 也能跑 |
| Live2D | 支持 | 不支持 |
| 特效 | 完整 | 已降级适配老内核 |
| 截图 | 含目录配置 + 自动清理 | 含目录配置 + 自动清理 |

**不确定选哪个就先下精简版**，跑得动、看着顺眼，再换完整版——数据可以直接搬过去。

两个版本各配了个 `-vbs.zip`：解压后双击 `启动.vbs`，会用 Edge 或 Chrome 的「应用窗口」模式打开，没有地址栏，看着像个正经软件。再双击一次就是关闭。

> **Windows 安装包（EXE）**：从 1.80 起另外提供 `ENcwork-setup.exe`，装完是原生应用窗口，不依赖浏览器，也**不受「杀毒软件误删 .vbs」影响**。Win10 / Win11 缺 WebView2 时由安装包内置的微软引导程序联网补装；**Win7 缺 WebView2 时安装包会按系统位数自动下载 109 版并静默装好**，详见下面的 [WebView2 说明](#win7--win8-用户先装-webview2-109)。

> 依赖库（拼音、PDF 导出/解析、截图渲染）全部内联在文件里，**断网也能完整使用**。唯一走网络的是 Google Fonts 的字体，连不上就回退系统字体，功能零影响。

---

## 两个版本的区别

精简版刻意去掉了一些功能，换体积和兼容性：

| 功能 | 完整版 | 精简版 | 说明 |
|---|---|---|---|
| Live2D 背景 | ✅ | ❌ | 精简版不含引擎，Win7 兼容性考虑 |
| 邦多利 / 世界计划主题 | ✅ | ❌ | 卡面资源包太大（83MB） |
| 动效与特效页 | ✅ | ❌ | 精简版只保留基础动效 |
| 特效截图 | ✅ | ❌ | 精简版不含 |
| 作业截图 | ✅ | ✅ | 两版都有 |
| 截图目录配置 | ✅ | ✅ | 两版都有 |

这一点由 `tools/check-parity.js` 自动保证——每次打包前跑一遍，缺功能会直接报错。

---

## 能干的事

**作业**
点卡片写，`Ctrl + Enter` 存。支持 Markdown、快捷词、模板、图片、标签、完成标记。边写边自动存草稿，手滑关掉也不丢。

**考勤**
点卡片点名，出勤 / 迟到 / 请假 / 缺勤四种状态，名字颜色随便改。名单能整班粘进去，支持中文、全拼、首字母搜（打 `zs` 出张三）。有周报月报，能导 CSV 和 PNG。

**作业历史**
日历视图 + 列表视图，支持全文搜索（中文 / 全拼 / 首字母）、按学科筛选。删掉的作业和学科会进回收站保留 30 天。

**统计**
作业量统计（各科对比图 + 明细表 + 时间范围筛选）、学习热力图、周报文字总结（最忙的一天、作业量前 3、单日峰值提醒）。

**倒计时**
考试时间表、节假日、周末都能自定义。精度可以只到天，也可以精确到分。

**考试看板**
单独的全屏页面，不占主界面。大字时钟 + 当前科目 + 考试时间范围，四种样式可选，「影院」那套是深底单列、时钟能显示到毫秒。字号能用滑杆拉。

**Live2D 背景（完整版独占）**
把你自己的 Live2D 模型放上去当背景。支持导入多个模型并存、动作列表随机、按时间自动换动作、参数手动调、跟随触摸转视线。默认关闭，不吃性能。

**撤销 / 重做**
顶栏按钮 + `Ctrl + Z` / `Ctrl + Shift + Z`，保留 30 步。删学科、删作业、清空当天作业都能撤。

**回收站**
顶栏按钮。删除的学科和作业进回收站保留 30 天，可单独恢复或彻底删除。

**跟随系统深色**
设置 → 主题外观 → 跟随系统深色模式。系统切深色时自动换对应深色主题，切回浅色时还原。

**其他零碎**
通知公告、远端公告推送、本地快照（留 10 份可回滚）、数据体检、导出 JSON / MD / PDF / 纯文本、自动备份、截图、实时运行日志、检查更新。

**问 AI**
不需要 API Key。选好数据范围，它把统计口径整理成一段提示词，复制到豆包 / ChatGPT / Claude 那边问就行。

---

## 更新系统

设置 → 数据管理 → 检查更新。也可以点快捷栏或关于页里的入口。

**怎么找到新版本**：内置 **9 条检测线路**，国内直连 `api.github.com` 常常被墙，所以挂了 8 个中转镜像（gh-proxy / ghproxy.net / ghfast.top / gitmirror / gh.llkk.cc / ghfile.geekertao / ghp.ci / kkgithub）。单条 9 秒超时，失败自动切下一条，**不用你手动选**。

**怎么下载**：**7 条下载镜像**（6 个加速节点 + GitHub 直连）分批并发竞速 —— 一次发 3 条，谁先回来用谁，剩下的立刻取消。下载完还会比对 `Content-Length`，镜像返回截断数据（实测某些节点会只给一半）会被识别出来并换下一条。

**不知道自己哪条快？** 设置 → 数据管理 → 更新 → 点「**网络线路测速**」。它会并发测所有线路，列出每条的真实延迟，告诉你当前网络下最快的检测线路和最快的下载镜像。这个结果只是给你看的，下载器本身已经会自己竞速。

**下载后怎么生效**：写入 IndexedDB，启动时用 `document.open/write` 替换文档，刷新即新版。也可以手动选 `.ENC` 包导入。

**远端公告**：从 GitHub 拉 `announcements.json`，按版本过滤，三级样式（普通 / 重要提醒 / 紧急公告）。

---

## Win7 / Win8 用户：先装 WebView2 109

EXE 版依赖 **WebView2 运行时**。Win10 / Win11 一般自带或能自动装，**Win7 装不了 109 以外的版本**——这是微软最后一个支持 Win7 的版本，再新的装上去会报 `no entry point` 起不来。

**安装包会自己处理这件事**：装的时候检测到 Win7 缺 WebView2，它会按你的系统位数自动挑对包、当场下载、静默装好，装完直接能用。整个过程你只需要等，不用去别的地方找文件。

自动下载失败时（没网、走代理、被安全软件拦）才会弹窗问你要不要开下载页手动装。手动的话：

| 系统 | 下载地址 | 大小 |
|---|---|---|
| 64 位 Win7 | [WebView2-109-x64.exe](https://github.com/kausmi/ENcwork/releases/download/ENC-Runtime/WebView2-109-x64.exe) | 143.6 MB |
| 32 位 Win7 | [微软更新目录页](https://catalog.update.microsoft.com/Search.aspx?q=WebView2%20109.0.1518.140%20x86) → 选 x86 那条 | 132.0 MB |

微软更新目录的直链（长期有效，TLS 1.0 也能拉，老机器用这两条更稳）：

```
x64: https://catalog.s.download.windowsupdate.com/c/msdownload/update/software/updt/2023/09/microsoftedgestandaloneinstallerx64_1c890b4b8dd6b7c93da98ebdc08ecdc5e30e50cb.exe
x86: https://catalog.s.download.windowsupdate.com/c/msdownload/update/software/updt/2023/09/microsoftedgestandaloneinstallerx86_179f59bc54d73843d9288a9fd5609de0e507b911.exe
```

- 版本：**109.0.1518.140**（2023-09-15 发布）
- x64 大小 150,552,536 字节 / x86 大小 138,366,936 字节

**手动安装**：双击，或在命令行跑

```bat
WebView2-109-x64.exe /silent /install
```
（32 位系统把文件名换成 x86 那份）

装完再打开 ENcwork 就能用了。

> 这个包的真身是「Microsoft Edge Update Setup」（FileVersion 1.3.177.11），它内含 WebView2 的强制安装逻辑，不是浏览器本体。装它**不会**动你机器上的 Edge。

> ⚠️ 如果你的系统是 Win10 1803 以上，**不用装这个**，装最新版 WebView2 就行，装 109 反而会限制新特性。

---

## 一些细节

- **数据在哪**：全在浏览器 localStorage 和 IndexedDB 里。换电脑、换浏览器都不带过去，想搬就用「导出数据」。
- **会不会丢**：有草稿自动保存 + 本地快照 + 回收站 + 可选自动备份到文件夹。四重保险，但还是建议偶尔导出一次 JSON。
- **怎么更新**：设置 → 数据管理 → 检查更新。可选发行版或预发行版通道。
- **能不能离线**：能。所有依赖库都内联在 HTML 里，断网照常用；只有字体走 Google Fonts，连不上就换成系统字体。
- **截图存哪**：设置 → 数据管理 → 截图保存与清理，可以选文件夹。开启「自动整理」后截图会存到所选文件夹下的 `ENcwork-截图` 子目录。
- **找不到设置项**：设置页顶部有搜索框，支持中文、全拼（`shezhi`）、首字母（`kjl`）、别名（`fps` → 性能）。输入即出结果，↑↓ 选、Enter 直达，开关类可以直接在结果行里点。
- **想自己摆卡片**：设置 → 布局与内容 → 开启「自定义拖动界面布局」，然后长按卡片标题或上面的按钮区就能拖动。快捷栏有个「重载布局」按钮（可在「快捷栏」里关掉显示），开着自定义布局时点它会先问你「要不要还原自动排布」。

---

## 附加资源包

程序本体之外，有几个独立的包按需下载：

### 主题资源包（约 83MB）

邦多利 / 世界计划主题的角色卡面与立绘。**仅完整版可用**。

👉 **[下载主题资源包](https://github.com/kausmi/ENcwork/releases/tag/ENC-Theme-Pack)**

导入方式：切到「邦多利」或「世界计划」主题 → 设置 → 数据管理 → 卡面资源包管理 → 导入资源包（选 zip，不要解压）。

内含 40 个邦多利角色 + 26 个世界计划角色的卡面与表情贴图。不导入不影响其他功能，只是这两套主题没有卡面背景。

### WebView2 运行时（x64 143.6MB / x86 132MB，仅 Win7 需要）

见上面 [Win7 / Win8 用户：先装 WebView2 109](#win7--win8-用户先装-webview2-109)。

### Live2D 引擎包（约 240KB）

Live2D 运行时从程序本体剥离成独立的**引擎包**（约 240KB）。这样程序本体小了一截，引擎也能单独升级。

👉 **[下载 Live2D 引擎包](https://github.com/kausmi/ENcwork/releases/tag/ENC-Engine-5r5)**

首次用 Live2D 需要先导入引擎：设置 → 数据管理 → Live2D 引擎 → 选择 `ENC-L2D-Engine-5r5.zip`（不要解压）。导入一次长期有效，不用重复导入。

引擎包支持 **Cubism 5**（moc3 v5 / v6），比之前的版本能多认一批新模型。

---

## 开发

仓库里带了三个自检脚本，建议每次打包前跑一遍：

```bash
# 一条命令跑完全部检查
node tools/preflight.js
```

它会依次执行：

| 脚本 | 检查什么 |
|---|---|
| `tools/audit-structure.js` | HTML 结构：JS 语法、script 配对、空 style 块、重复 ID、未闭合属性 |
| `tools/check-parity.js` | 两版功能对齐：15 项功能逐项比对，缺失报错 |
| `tools/check-css-conflict.js` | 样式块冲突：同一选择器被多个 `!important` 设置 `display` 时报警 |
| `tools/check-vbs.js` | vbs 校验：换行符必须是 CRLF、无 BOM、续行符完整、无可疑启动参数 |

**为什么需要这些**：

- `check-parity` 是因为之前 legacy 缺了更新弹窗和截图面板，全靠人工排查才发现
- `check-css-conflict` 第一次跑就抓到一个真实冲突（legacy 的 `fx-card` 有 grid/block 打架）
- `check-vbs` 是因为 vbs 换行符一旦变成 LF，Windows 的续行符 `& _` 会解析失败，整个脚本报错

单独跑某个检查：

```bash
node tools/audit-structure.js
node tools/check-parity.js
node tools/check-css-conflict.js
node tools/check-vbs.js /path/to/启动.vbs
```

### 打包 Windows EXE

`exe/` 里是一个 Tauri 2 外壳，把 `dist/ENcwork-*.html` 当本地页面加载。

有三条路，按你手上有什么挑：

**一、本机直接编（Android/Termux，已验证可行）**

```bash
sh exe/setup-toolchain.sh      # 一次性：装工具链、补 NSIS、造链接 shim
sh exe/build-exe-local.sh      # 两版全编 + 打包 + 签名 + 生成 latest.json
sh exe/build-exe-local.sh otto # 只编一个
```

产物落在 `exe/dist/`。这条路要绕三个坑，`setup-toolchain.sh` 顶部逐条写了原因：

1. Termux 的 `rust` 包只带 android / wasm 的 std，缺 `x86_64-pc-windows-gnu`
2. Termux 的 rustc 是「从源码包自编译」的，版本身份串多一段 `(built from a source tarball)`，跟官方 std 的版本哈希永远对不上 → 必须用 `-Z build-std` 拿 rust-src 自己编 std
3. llvm-mingw 用 compiler-rt 不用 libgcc，链接时 lld 找不到 `-lgcc` / `-lgcc_eh` → 用 `libunwind.a` 顶替

**二、GitHub Actions（干净环境，推荐给孩子电脑用）**

```
.github/workflows/build-exe.yml
```

- 推 `ENC-V*` 开头的 tag → 自动构建两个版别并上传到该 Release
- 或在 Actions 页面手动触发（可选只编 otto 或只编 legacy）

**三、在 Windows 上编**

装 Rust + VS Build Tools + Node，`npx @tauri-apps/cli@^2 build` 直接出 NSIS 安装包。这条最顺，但要一台 Windows。

关键文件：

| 文件 | 作用 |
|---|---|
| `exe/src-tauri/tauri.conf.json` | 窗口尺寸、NSIS 打包、WebView2 嵌入方式、更新端点 |
| `exe/src-tauri/src/main.rs` | 注册 updater / dialog / opener 三个插件 |
| `exe/inject_edition.py` | 把 `application-edition` 元信息注入打包用的 index.html |
| `exe/patch_conf.py` | 按版别改 identifier / productName / 更新端点 |
| `exe/patch_bundle_type.py` | 把 exe 里的 `__TAURI_BUNDLE_TYPE_VAR_UNK` 改成 `_NSS`（tauri-bundler 打 NSIS 时会做这步） |
| `exe/installer.nsi` | NSIS 安装脚本（中文界面、WebView2 检测与按需下载安装、桌面+开始菜单快捷方式） |
| `exe/sign_release.py` | 给安装包签 `.sig` 并生成 `latest-<edition>.json` |
| `exe/setup-toolchain.sh` | 本机一次性准备 |
| `exe/build-exe-local.sh` | 本机一键构建 |

**注意两点**：

1. 两个版别的 `identifier` 必须不同（`com.kausmi.encwork` / `com.kausmi.encwork.legacy`），否则装一个会覆盖另一个。
2. Tauri updater 的签名**不能关**。要出 `.sig` 文件必须配 `TAURI_SIGNING_PRIVATE_KEY` 仓库密钥；没配时 CI 会自动关掉 `createUpdaterArtifacts`，构建能过但没有更新签名。**私钥丢了就再也无法给已安装用户推更新**，务必备份。

---

## 遇到问题

发邮件到 **tokyo_aono@qq.com**，或者开个 [Issue](https://github.com/kausmi/ENcwork/issues)。

能附上「设置 → 关于 → 运行错误日志」里的内容最好，定位会快很多。

---

## 关于

写给教室大屏用的小工具，业余时间慢慢磨的。

如果它让你少擦几次黑板，那就值了。
