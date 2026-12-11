# ENcwork

教室大屏上用的作业板。

> 当前版本 **1.90** · [下载](https://github.com/kausmi/ENcwork/releases/latest)

## 下载哪个

去 [Releases](https://github.com/kausmi/ENcwork/releases) 下最新版。

| | 完整版 OTTO | 精简版 legacy |
|---|---|---|
| 文件 | `ENcwork-otto-1.90.html` | `ENcwork-legacy-1.90.html` |
| 大小 | 3.9 MB | 3.6 MB |
| 主题 | 23 套 | 23 套 |
| 系统要求 | Win7 / Win8 / Win10 及以上 | Win7 / Win8 / Win10 及以上 |
| Live2D | 有 | 没有 |
| 主题包 / 随机主题 | 有 | 没有 |
| 动效特效 | 完整 | 降级适配老内核 |

拿不准先下精简版。能跑、看着顺眼，再换完整版，数据能直接搬。

1.90 起两版都内置了同一套兼容层，老电脑装完整版也能正常显示，不再有「Win7 只能用精简版」的限制。

### 安装包分两种

每个版本都出两个安装包，程序完全一样，只差带不带运行环境：

| | `-lite` | `-full` |
|---|---|---|
| 大小 | 约 7 MB | 约 160 MB |
| WebView2 运行时 | 不含 | 内嵌 |
| VC 运行库 | 不含 | 内嵌 |
| 装完就能用 | Win10/11 | 任何系统 |

**Win7 / Win8 直接拿 `-full`**，双击装完就能开。选 `-lite` 要自己补两样：

1. **WebView2 运行时** —— 只能装 **109 版**（微软 110 版起不支持 Win7）
2. **VC 运行库** —— 只能装 **VS2019 的 14.29**（VS2022 的 14.40+ 在 Win7 上报「此处理器类型不支持」）

两样都在 [运行时组件](https://github.com/kausmi/ENcwork/releases/tag/ENC-Runtime) 页面，按系统位数选。

装完是个原生窗口，不用你另外装浏览器，也不容易被杀软当可疑文件删掉。

拼音、PDF 导出解析、截图渲染这些库都塞进 HTML 里了，断网照常用。只有 Google Fonts 的字体走网络，连不上就退系统字体，功能不受影响。

## 关于 VBS 启动器

以前发的是 `ENC-*-vbs.zip`，解压双击 `启动.vbs`，拿 Edge 或 Chrome 的应用窗口模式打开，看着像个正经软件。

1.80 起不再提供，也不再维护和适配。1.90 起相关代码已从主文件移除。

`.vbs` 在杀软眼里天生可疑。它就是个能随便调 `WScript.Shell` 跑命令的脚本格式，写得多干净都躲不过启发式规则。用户下下来被杀软删掉、被系统拦掉，反馈里一多半是这事。EXE 版把这个问题解决了，也就没必要再留一条维护成本更高、体验更差的路。

已经发过的旧包（最新到 1.70）不删档，还能下。但这些包不再提供任何修复，出了问题也不处理。仓库里的 `dist/启动.vbs` 留着当存档，不参与打包；`tools/check-vbs.js` 也还在，现在只服务于那份存档。

还在用 vbs 的，数据不会丢，它存在浏览器里。装好 EXE 之后打开「导出数据」导个 JSON 进去就接着用，页面设置也一起带过去。

## 能干什么

作业卡片点开就能写，`Ctrl + Enter` 存。Markdown、快捷词、模板、图片、标签、完成标记都有，边写边存草稿，手滑关掉也不丢。

考勤也是点卡片点名，出勤 / 迟到 / 请假 / 缺勤四种状态，名字颜色能改。名单整班粘进去就行，中文、全拼、首字母都能搜，打 `zs` 出张三。周报月报能导 CSV 和 PNG。

作业历史有日历和列表两种视图，能全文搜、按学科筛。删掉的学科和作业进回收站，留 30 天。

统计页有各科作业量对比、学习热力图，还有一段周报文字总结（最忙的一天、作业量前三、单日峰值提醒）。

倒计时可以自己加，考试、节假日、周末都行，精度到天或者到分。

考试看板是单独的全屏页，不占主界面。大字时钟、当前科目、考试时间范围，四套样式；「影院」那套是深底单列，时钟精确到毫秒。

Live2D 背景只有完整版有。把自己的模型放上去当背景，多模型共存、动作随机、按时间自动换动作、参数手调、跟随触摸转视线。默认关着，不吃性能。

撤销重做留 30 步，顶栏按钮加 `Ctrl + Z` / `Ctrl + Shift + Z`，删学科、删作业、清空当天都能撤。

跟随系统深色，系统切深色自动换对应主题，切回浅色还原。

问 AI 不需要 API Key。选好数据范围，它把统计口径整理成一段提示词，你复制到豆包 / ChatGPT / Claude 那边问。

还有些零碎的：通知公告、远端公告推送、本地快照（留 10 份可回滚）、数据体检、导出 JSON / MD / PDF / 纯文本、自动备份、截图、实时运行日志、检查更新。

## 1.90 改了什么

**截图和备份收进一个文件夹**

以前截图一个地方、备份另一个地方，时间久了找不到。现在统一收进所选文件夹下的 `ENC` 里：

```
ENC/
  截图/
  备份/
```

第一次选文件夹时自动建好。换目录会把原来的内容搬过去，不会「换个位置以前的文件就找不到了」。

**老电脑能正常显示了**

新浏览器支持很多花哨的 CSS 写法（半透明混色、毛玻璃、复杂嵌套选择器），老版本不支持。硬要用，结果就是——卡片没有底色、快捷栏只剩几个光秃秃的图标、设置里的开关滑块看不见。

1.90 起程序会自己检测：支持就上完整效果，不支持就换成朴素实现。同一份文件，新电脑老电脑都能跑。

**设置界面顺手多了**

- 常用的排前面（主题、背景、备份这些），不用翻
- 展开后的间距固定了，不再忽大忽小
- 标题栏加了个 ⟳ 按钮，界面乱掉时点一下重载，不用整页刷新
- 快捷栏加了个「刷新页面」按钮
- 点「重置」会先问一句，防手滑

**修了一堆 bug**

- 更新一直卡在「下载中」—— 参数传错了，请求直接失败，按钮还不恢复
- 热更新永远说「已是最新」—— 三处字段名对不上
- 收藏星标全没了 —— 三个问题叠在一起
- 「AI 助手」的副标题写着「备份、恢复与清理」—— 匹配规则被「数据分析」里的「数据」抢走了
- 搜「提示框」搜不到 —— 搜索索引漏了面板名
- 备份列表是空的 —— 改了存放位置，扫描还只看老地方
- 自定义背景图上下透明 —— 补边层被压在最底下，几百行代码白写
- 复古手账主题看不清字 —— 底色改浅了，文字还是深色主题那套

**精简版改成自动生成**

以前两版是两份手工维护的 HTML，每次改功能要同步两遍，实测漏同步十几次。现在 `ENcwork-otto.html` 是唯一源文件，legacy 由脚本裁剪生成，所有修复只改一处。

## 更新

设置 → 数据管理 → 检查更新。快捷栏和关于页也有入口。

检测线路 9 条。国内直连 `api.github.com` 经常不通，所以挂了 8 个中转镜像（gh-proxy / ghproxy.net / ghfast.top / hub.gitmirror / gh.llkk.cc / ghfile.geekertao / ghp.ci / kkgithub）。单条 9 秒超时，失败自动切下一条，不用手动选。

下载镜像 7 条，一次发 3 条竞速，谁先回来用谁，剩下的立刻取消。下完比对 `Content-Length`，有些节点会返回截断数据（实测有），这种会被认出来换下一条。

不知道哪条快，设置里点「网络线路测速」，它并发测所有线路给真实延迟。结果只是参考，下载器本身就自己竞速。

下完写进 IndexedDB，启动时用 `document.open/write` 替换文档，刷新就是新版。也可以手动选 `.ENC` 包导入。

远端公告从 GitHub 拉 `announcements.json`，按版本过滤，三级样式（普通 / 重要 / 紧急）。

## Win7 / Win8：先装 WebView2 109

EXE 要 **WebView2 运行时**。Win10 / Win11 通常自带或能自动装。Win7 装不了 109 以外的版本，那是微软最后一个支持 Win7 的，装新的上去会报 `no entry point` 起不来。

**最省事的是下 `-full` 安装包**，它把 WebView2 和 VC 都内嵌了，双击装完就能开。

用 `-lite` 包的话，安装器检测到缺 WebView2 会弹窗告诉你，并给出下载链接 —— 不会自动下载（自动下载 + 静默执行是杀软判「下载器」的典型特征，为这个砍掉的）。

手动装的话，两个文件都在这里：

| 系统 | 地址 | 大小 |
|---|---|---|
| 64 位 Win7 | [WebView2_109_x64.exe](https://github.com/kausmi/ENcwork/releases/download/ENC-Runtime/WebView2_109_x64.exe) | 143.6 MB |
| 32 位 Win7 | [WebView2_109_x86.exe](https://github.com/kausmi/ENcwork/releases/download/ENC-Runtime/WebView2_109_x86.exe) | 132.0 MB |

VC 运行库同理，同一个页面：

| 系统 | 文件 | 大小 |
|---|---|---|
| 64 位 | [VC_redist_2019_x64.exe](https://github.com/kausmi/ENcwork/releases/download/ENC-Runtime/VC_redist_2019_x64.exe) | 24.2 MB |
| 32 位 | [VC_redist_2019_x86.exe](https://github.com/kausmi/ENcwork/releases/download/ENC-Runtime/VC_redist_2019_x86.exe) | 13.2 MB |

**VC 必须是 2019 的 14.29**。VS2022 的 14.40+ 在 Win7 上会直接报「此处理器类型不支持该安装程序包」。

微软更新目录的直链长期有效，TLS 1.0 也能拉，老机器用这两条更稳：

```
x64: https://catalog.s.download.windowsupdate.com/c/msdownload/update/software/updt/2023/09/microsoftedgestandaloneinstallerx64_1c890b4b8dd6b7c93da98ebdc08ecdc5e30e50cb.exe
x86: https://catalog.s.download.windowsupdate.com/c/msdownload/update/software/updt/2023/09/microsoftedgestandaloneinstallerx86_179f59bc54d73843d9288a9fd5609de0e507b911.exe
```

版本 109.0.1518.140（2023-09-15）。x64 是 150,552,536 字节，x86 是 138,366,936 字节。

手动装就双击，或者：

```bat
WebView2_109_x64.exe /silent /install
```

32 位系统把文件名换成 x86 那份。

这包的真身是「Microsoft Edge Update Setup」（FileVersion 1.3.177.11），带 WebView2 的强制安装逻辑，不是浏览器本体。装它不会动你机器上的 Edge。

已经是 Win10 1803 以上的别装这个，装最新版 WebView2 就行。109 是给 Win7/8 用的降级方案。

**装完还是白屏？**

八成还是 WebView2 没装上。打开「设置 → 其他 → 系统信息与诊断」，能看到当前 WebView2 版本号，显示「未检测到」就是没装成功。

还有一种可能：右键图标 → 属性 → 兼容性，看看是不是勾了「以兼容模式运行」。IE 模式渲染不了这个程序，取消勾选就好。

## 一些常被问到的

数据存浏览器里，localStorage 和 IndexedDB。换电脑换浏览器都不带过去，要搬就「导出数据」。

会不会丢？草稿是边写边存的，另外还有本地快照、回收站、可选自动备份到文件夹。真怕丢就偶尔导一次 JSON。

能离线吗？能，依赖库全内联，只有字体走 Google Fonts。

截图去哪了？设置 → 数据管理 → 截图保存与清理。1.90 起统一收进所选文件夹下的 `ENC/截图/` 里，备份在 `ENC/备份/`。第一次选文件夹时自动建好，换目录会把原来的内容迁过去。

找不到设置项？设置页顶部有搜索框，中文、全拼（`shezhi`）、首字母（`kjl`）、别名（`fps` 找性能）都行。输入即出结果，↑↓ 选、Enter 直达，开关类能直接在结果行里点。

想自己摆卡片？设置 → 布局与内容 → 开「自定义拖动界面布局」，然后长按卡片标题或按钮区拖动。快捷栏有个「重载布局」按钮，开着自定义布局时点它会先问要不要还原自动排布。

## 额外的资源包

程序本体之外还有几个独立包，按需下。

### 主题资源包（约 83 MB）

邦多利 / 世界计划主题的角色卡面和立绘，只有完整版能用。

[下载主题资源包](https://github.com/kausmi/ENcwork/releases/tag/ENC-Theme-Pack)

切到「邦多利」或「世界计划」主题 → 设置 → 数据管理 → 卡面资源包管理 → 导入（选 zip，不要解压）。

40 个邦多利角色加 26 个世界计划角色的卡面与表情贴图。不导入也能用，只是这两套主题没卡面背景。

### Live2D 引擎包（约 240 KB）

运行时从本体剥离成独立引擎包，本体小一截，引擎能单独升级。

[下载 Live2D 引擎包](https://github.com/kausmi/ENcwork/releases/tag/ENC-Engine-5r5)

设置 → 数据管理 → Live2D 引擎 → 选 `ENC-L2D-Engine-5r5.zip`（不要解压），导一次长期有效。

支持 Cubism 5（moc3 v5 / v6），比之前多认一批新模型。

## 开发

### 发版前自检

```bash
node tools/preflight.js   # 结构 + 功能对齐
node tools/review.js      # 完整静态审查，101 项
```

`preflight.js` 跑四项：

| 脚本 | 查什么 |
|---|---|
| `tools/audit-structure.js` | JS 语法、script 配对、空 style 块、重复 ID、未闭合属性 |
| `tools/check-parity.js` | 两版功能对齐，逐项比对 |
| `tools/check-css-conflict.js` | 同一选择器被多个 `!important` 设 `display` 时报警 |
| `tools/check-vbs.js` | vbs 存档文件校验（CRLF、无 BOM、续行符完整） |

搞这些是有来由的。`check-parity` 是因为 legacy 曾经缺了更新弹窗和截图面板，靠人肉才翻出来；`check-css-conflict` 第一次跑就抓到真冲突（legacy 的 `fx-card` grid/block 打架）。

单独跑也行，`check-vbs.js` 要带路径。

### legacy 是自动生成的

1.90 起 **`dist/ENcwork-otto.html` 是唯一源文件**，legacy 由脚本裁剪：

```bash
node tools/build-legacy.js     # 只生成 legacy
bash tools/sync-build.sh       # 生成 + 同步 exe/web + 结构检查（推荐）
```

裁剪规则在 `tools/build-legacy.js` 顶部：按 id 前缀删掉 Live2D、主题包、随机主题、学期归档等完整版独占块。

有个**内容保护**机制要注意：块内如果出现 `window.ENC_UPDATE`、`window.takeScreenshot`、`function saveData` 这类关键全局，即使 id 前缀命中也不删。这是踩出来的 —— 有个 `<script id="enc-l2d-log-code">` 有 103KB，里面混了整套更新系统，只按 id 删会把更新功能一起干掉。

改功能时**只改 otto**，然后跑 `sync-build.sh`。不要再手工编辑 legacy。

### 打包 EXE

`exe/` 是个 Tauri 2 外壳，把 `dist/ENcwork-*.html` 当本地页面加载。三条路：

**一、本机直接编**（Android / Termux，已验证可行）

```bash
sh exe/setup-toolchain.sh      # 一次性：装工具链、补 NSIS、造链接 shim
sh exe/build-exe-local.sh      # 两版全编 + 打包 + 签名 + 生成 latest.json
sh exe/build-exe-local.sh otto # 只编一个
```

产物在 `exe/dist/`。

**本机只能出 `-lite` 包**。`-full` 要内嵌 130MB+ 的 WebView2，`makensis` 需要把它整个映射成可写内存，而 Android 只允许只读 mmap —— 会直接报 `error creating mmap`。脚本里做了容错：失败就跳过，继续构建 lite，full 交给 CI。

要出 full 包，先准备好四个文件再传环境变量：

```bash
export VCX64=vc2019_x64.exe   # 必须 VS2019 的 14.29
export VCX86=vc2019_x86.exe
export WV2X64=WebView2_109_x64.exe   # 必须 109 版
export WV2X86=WebView2_109_x86.exe
sh exe/build-exe-local.sh
```

这条路要绕三个坑，`setup-toolchain.sh` 顶部逐条写了原因：

1. Termux 的 `rust` 包只带 android / wasm 的 std，缺 `x86_64-pc-windows-gnu`
2. Termux 的 rustc 是源码包自编译的，版本身份串多一句 `(built from a source tarball)`，跟官方 std 的版本哈希永远对不上，必须用 `-Z build-std` 拿 rust-src 自己编 std
3. llvm-mingw 用 compiler-rt 不用 libgcc，链接时 lld 找不到 `-lgcc` / `-lgcc_eh`，用 `libunwind.a` 顶替

**二、GitHub Actions**（干净环境）

`.github/workflows/build-exe.yml`：推 `ENC-V*` tag 自动构建两版并上传到该 Release；也能在 Actions 页面手动触发。

里面有个单独的 `build-full` job 专门出 full 包 —— 它下载 VC 和 WebView2，用 makensis 内嵌打包。

**三、在 Windows 上编**

装 Rust、VS Build Tools、Node，`npx @tauri-apps/cli@^2 build` 直接出 NSIS 安装包。这条最顺，就是要一台 Windows。

关键文件：

| 文件 | 干什么的 |
|---|---|
| `exe/src-tauri/tauri.conf.json` | 窗口尺寸、NSIS 打包、WebView2 嵌入方式、更新端点 |
| `exe/src-tauri/src/main.rs` | 外壳逻辑：桥接命令、下载落盘、权限放行、垫片注入 |
| `exe/desktop-shim.js` | 由外壳注入，给页面补 `showDirectoryPicker` 等桌面能力 |
| `exe/inject_edition.py` | 往打包用的 index.html 注入 `application-edition` |
| `exe/patch_conf.py` | 按版别改 identifier / productName / 更新端点 |
| `exe/patch_bundle_type.py` | 把 `__TAURI_BUNDLE_TYPE_VAR_UNK` 改成 `_NSS` |
| `exe/installer.nsi` | NSIS 脚本（中文界面、lite/full 双包、快捷方式） |
| `exe/sign_release.py` | 签 `.sig` 并生成 `latest-<edition>.json` |
| `exe/setup-toolchain.sh` | 本机一次性准备 |
| `exe/build-exe-local.sh` | 本机一键构建 |
| `tools/build-legacy.js` | 从 otto 自动裁剪出 legacy |
| `tools/sync-build.sh` | 一键：生成 legacy → 同步 exe/web → 结构检查 |

两个坑：

1. 两版 `identifier` 必须不同（`com.kausmi.encwork` / `com.kausmi.encwork.legacy`），否则装一个覆盖另一个。
2. Tauri updater 的签名不能关。要出 `.sig` 得配 `TAURI_SIGNING_PRIVATE_KEY`；没配时 CI 会自动关掉 `createUpdaterArtifacts`，构建能过但没有更新签名。私钥丢了就再也推不了更新，务必备份。

## 遇到问题

发邮件到 **tokyo_aono@qq.com**，或者开 [Issue](https://github.com/kausmi/ENcwork/issues)。

能附上「设置 → 关于 → 运行错误日志」里的内容最好，定位快很多。

## 关于

Brand New World!<br>
将双手捧满幸福<br>
献给你
