# Issue tracker: GitHub

本仓库的规格和工单存放在 [GitHub Issues](https://github.com/Czerror/ziwei-iztro-mcp/issues)。在仓库目录使用 `gh` CLI 操作。

## Conventions

- 用 Issue 记录规格、验收条件、实施任务和跨会话决策。普通单次任务可直接按用户请求处理。
- 用 `gh issue create` 创建工单，用 `gh issue view <number>` 读取完整内容、评论和标签，用 `gh issue list` 查看待办。
- 相关的规格、决策和实施票通过 GitHub 子 Issue 关联。子 Issue 不可用时，在正文写 `Part of #<number>`。
- 用 GitHub Issue dependencies 表达阻塞关系。功能不可用时，在正文写 `Blocked by: #<number>`。
- 用户批准、决策变化、验证结果和完成结论追加到对应 Issue 的评论中。完成后关闭并核对状态。
- 技能要求发布到 issue tracker 时创建 GitHub Issue。要求获取相关 ticket 时用 `gh issue view` 读取完整 Issue 和评论。

## PRs as a request surface

No. PR 是代码交付，不自动进入需求分诊。

## Wayfinding

- 地图使用一个 parent Issue，决策与实施任务拆成关联的 child Issues。
- 地图使用 `wayfinder:map` 标签。子任务按 `research`、`prototype`、`grilling` 或 `task` 使用对应 `wayfinder:<type>` 标签。
- 在开始子任务前认领 Issue。完成时评论记录答案，关闭子任务，并把结论链接追加到地图。
