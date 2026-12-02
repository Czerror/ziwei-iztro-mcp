# ziwei-iztro-mcp 仓库规则

本项目以 Node.js 提供 MCP stdio 服务器，封装紫微斗数计算和西方占星能力。

## Agent skills

### Issue tracker

规格与工单使用 GitHub Issues，PR 不作为分诊请求。见 `docs/agents/issue-tracker.md`。

### Triage labels

分诊角色到仓库标签的映射见 `docs/agents/triage-labels.md`。

### Domain docs

本仓库采用 single-context 文档布局。领域文档读取规则见 `docs/agents/domain.md`。

## 按需查文档

| 当前问题 | 查阅入口 |
| --- | --- |
| 安装、客户端配置及 MCP Tool/Resource 用法 | `README.md`、`mcp-config.example.json` |
| 包脚本、依赖和 TypeScript 编译设置 | `package.json`、`package-lock.json`、`tsconfig.json` |
| MCP 注册和 stdio 服务启动 | `src/index.ts` |
| Tool 输入契约及请求处理 | `src/schemas/`、`src/tools/` |
| iztro、celestine 的计算适配 | `src/adapters/` |
| 格式化、别名、真太阳时和错误处理 | `src/utils/` |
| MCP Resource 定义与知识内容 | `src/resources/` |

## 环境与验证

代码变更后运行 `npm run typecheck`、`npm run build` 和 `git diff --check`。当前 `package.json` 未定义测试或 lint 脚本。新增检查时先确认它覆盖的具体故障，以及现有检查为何不足。

只改文档时检查差异空白、文件路径、链接和命令，不运行产品构建。`dist/` 由构建生成，不直接编辑或提交。

## 仓库级约束

### MCP 契约与实现

- Tool、Resource 的名称、输入、输出和错误行为属于公开接口。修改契约时同步更新 Zod schema、处理器和 `README.md`。
- 新 Tool 在 `src/tools/` 实现，在 `src/index.ts` 注册；输入约束放在 `src/schemas/`。Resource 按 `src/resources/` 的现有入口注册。
- 紫微斗数与西方占星计算分别通过 `src/adapters/astro.ts` 和 `src/adapters/celestine.ts` 适配。`configure` 会修改 iztro 全局配置并影响后续调用，调整时保留其部分更新和重置语义。
- stdio 的标准输出承载 MCP 协议消息。诊断日志写入标准错误。
- 修改依赖时核对升级说明，并保持 `package.json` 与 `package-lock.json` 同步。

### 用户可见文档

Tool、Resource、参数或行为有用户可见变化时，同步更新 `README.md`。用户可见功能变更记入 `CHANGELOG.md` 的 `Unreleased`，发版时归入对应版本和日期。常规开发不改版本号，发版时遵循语义化版本，并同步更新 `package.json`、`package-lock.json` 和 `CHANGELOG.md`。

## 规格与工单

使用 [GitHub Issues](https://github.com/Czerror/ziwei-iztro-mcp/issues) 管理规格和工单。规格 Issue 记录目标、范围与可验证的验收条件，实施票与相关决策票通过 Issue 链接关联。用户批准、决策变化和验收结果追加到对应 Issue 的评论中，完成后关闭并核对状态。

## 变更流程

实施前明确问题、范围和验收条件。以下任一情况按大型改造处理：新增、删除或改变公开 Tool/Resource 契约；改动至少三个核心源码目录；改动至少十个文件。大型改造先在 Issue 记录方案和验收条件，取得用户批准后拆分并实施。可在单次会话完成的普通任务按用户请求直接实施。

涉及公开接口设计时使用 `api-and-interface-design`；调整模块边界时使用 `codebase-design`；行为保持型重构使用 `safe-refactor`；审查 PR 时使用 `code-review`。按当前宿主实际可用技能执行。所需技能或审查能力不可用时，先向用户说明并确认替代流程。

改动运行中的 MCP 客户端或服务配置前保留用户正在使用的进程和设置。需要重启服务或刷新客户端配置时，在交付中说明操作，由用户决定执行时机。

## Git 与交付

本地 `dev` 和远端 `origin/dev` 是集成开发分支。`main` 仅用于发版，并在发版时从 `dev` 快进同步。本地工作区固定在 `dev`，任务默认从最新的 `origin/dev` 创建短期任务分支和隔离 worktree，PR 目标为 `dev`，按 GitHub 仓库当前允许的方式合入。临时 worktree 使用全局指令规定的临时根目录。

当前远端尚无 `origin/dev` 时，从 `origin/main` 初始化本地 `dev`。创建并推送远端 `dev` 需要用户明确授权。在远端集成分支建立前，不创建依赖 `origin/dev` 的 PR。

开发期间仅暂存本任务文件，按逻辑单元使用中文 Conventional Commit。PR 审查前固定任务分支与 `origin/dev` 的 merge-base SHA，审查完整任务差异。合入后 fetch 并将本地 `dev` 快进到 `origin/dev`。发版时在 `dev` 完成版本和变更日志更新，通过验证后将 `main` 快进到 `dev`。不直接向集成分支推送任务改动。

交付时报告改动、验证、分支和 PR 状态，以及需要用户执行的重启或配置刷新操作。同步、合并或清理失败时保留现场并说明失败阶段。
