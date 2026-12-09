# AGENTS.md

## 仓库协作规则（全部仓库统一，2026-12-09）

- main 只通过 PR 合并。分支名用 `feat/`、`fix/`、`docs/`、`chore/` 加简短英文描述，合并后删除分支。
- 提交说明写成 `类型: 中文描述`，例如 `docs: 补充三视图规则`。
- 发版：更新 CHANGELOG.md（或版本号）→ 打 tag → 安装包放 GitHub Releases，不提交进仓库。
- 不提交依赖缓存、构建产物和大文件（单个超过 10 MB 的视频、PDF、大图）；需要时放 Releases 或网盘，在 README 留链接。
- 新建、停用或改变仓库职责时，同步更新 personal-hub 的 `项目总览.md`。
