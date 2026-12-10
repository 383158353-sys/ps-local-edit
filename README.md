# Photoshop 局部 AI 改图插件

> - **用途**：Photoshop 局部 AI 改图插件。
> - **分层**：软件（全部仓库分工见 personal-hub 的项目总览）
> - **关联**：安装包（.ccx）发在 [Releases](https://github.com/383158353-sys/ps-local-edit/releases)，不再提交进仓库；与 cine-prompt 可分别使用、按需联动。
> - **更新方式**：在分支上改，PR 合并到 main；协作规则见 [AGENTS.md](AGENTS.md)。

> **另一台电脑安装**：见 [INSTALL-其他电脑.md](INSTALL-其他电脑.md)。也可直接装影词魔方桌面包（会带上本插件）：https://github.com/383158353-sys/cine-prompt/releases

Photoshop 内的简洁 UXP 面板，通过 https://api.lk888.ai 调用生图模型，使用 PS 原生选区完成局部修改。

## 功能

- 框选或套索读取选区，紧贴选区捕获参考画面并保留原选区蒙版。
- 添加、拖入或粘贴截图作为编号参考图。
- 输入修改要求，选择模型、清晰度、尺寸及 1–4 张结果。
- 多处改图可后台生成；顶部标签切换，关闭后在历史记录恢复。
- 结果点击添加独立图层，按原坐标和尺寸回填；允许重复添加。
- 图片右上角放大预览，预览内下载或右键保存原图。
- 模型菜单固定为原有五项和即梦 5.0 Pro、GK Image 2.0、千问 Image Max；检查 API 只核对这些预设，不会混入聊天等其他模型。
- 语音按钮启动本机 Windows 中文听写，再点停止；文字插入修改要求。需启动本机语音助手，音频不上传到模型 API。

## 安装

需要 Photoshop 25.0 或更新版本。目前本机 Photoshop 27.6 已加载，用户已进行实际生成与图层回填；不同宿主和模型仍需自行验证。

1. 推荐运行影词魔方仓库发布页的 `CinePrompt-Photoshop-Windows.exe`，安装包同时部署桌面程序、本机助手和本插件。
2. 单独安装插件时可尝试双击 `dist/局部改图-LK888-0.1.8.ccx` 使用 Creative Cloud 安装。
3. 若本地 CCX 无法安装，通过 Adobe UXP Developer Tool 添加 `plugin/manifest.json`，点击 Load。
4. 在 PS 增效工具中打开面板，进入设置填写并保存自己的 LK888 API Key。
5. 在 RGB 文档选择区域，点击更新选区，输入要求后生成。
6. 生成完成后点击候选图添加图层。放大查看与添加操作分开。

Windows 上也可运行 `scripts/install-plugin-autoload.ps1` 添加登录启动项。启动后它会在 Photoshop 每次打开时重新注册开发版插件，无需手动运行 `打开局部改图插件.cmd`。这是本机开发加载的自动恢复入口，不等于 Adobe Marketplace 正式安装。

密钥保存在本机 UXP secureStorage。模型 ID 以 LK888 API 返回为准；若某预设 ID 与账号提供的模型 ID 不一致，可在设置页配置自定义 ID。模型可用性、速度及费用以平台账号为准。一次生成多张会提交多个任务。

## 开发

核心测试无需额外依赖，使用 Node.js 执行：

```sh
node --test tests/api.test.cjs tests/panel.test.cjs tests/png.test.cjs tests/voice.test.cjs tests/prompt-editor.test.cjs
```

Windows 打包：

```powershell
./scripts/package.ps1
```

浏览器检查脚本使用 Playwright；本机版本引用了本地运行时路径，其他环境需调整引用。

## 边界

生成与添加图层分开。历史保存输入和结果，但导入时必须回到原文档，画布尺寸变化会阻止自动导入。输入图片和提示词发送到 LK888；图片下载不附带 API Key。原选区蒙版限制显示区域，模型可能改变区域内构图。输入 PNG 无损编码，结果保存模型原始文件；回填缩放和模型输出分辨率仍会影响显示细节。

## 来源与许可

选区捕获、坐标变换、智能对象和蒙版模块复用 [FromPS / ToPS](https://github.com/dgl-10/PhotoshopPlugin)，版本 `2fc17b33f1406e39b73cb09d2042fb6acb248a68`。项目保留其 CC BY-NC-SA 4.0 许可及商业使用说明，见 [LICENSE](LICENSE) 与 [来源说明](plugin/NOTICE.md)。本适配版供个人非商业使用。

## 本机语音输入（Windows）

使用系统已安装的中文语音识别引擎，需允许桌面应用访问默认麦克风。先打开 PS，再双击根目录的 `打开局部改图插件.cmd`，该入口会启动本机语音服务并加载插件。服务仅监听 `127.0.0.1:17402`，只在点击语音时启用麦克风；再次点击停止，每次最多 60 秒。识别失败会显示原因，不会调用生图 API。关闭或切换改图、提交生成时会停止当前听写。离线引擎的识别质量取决于麦克风和语言包；也可使用 Win+H 或输入法听写。

## 输入框与粘贴

修改要求使用 PS 原生文本框，后台查询不会重建顶部标签或覆盖输入内容。Ctrl+V 或输入框右键菜单的“粘贴”可插入文字；复制的截图会添加为参考图。纯文字使用 UXP 剪贴板接口；截图读取通过本机 Windows 助手，仅在用户执行粘贴时读取剪贴板，不上传到识别服务。
