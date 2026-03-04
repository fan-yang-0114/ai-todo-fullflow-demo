# 待办清单 Web App（零基础 AI 全流程示例）

这是一个最小可运行项目，目标是帮你从 0 体验完整流程：
`需求定义 -> AI 产出代码 -> 本地运行 -> 测试验收 -> 发布上线 -> 复盘`

## 1. 你将得到什么
- 可新增待办
- 可勾选完成
- 可删除待办
- 刷新后数据仍保留（`localStorage`）

## 2. 环境准备
- 安装 Node.js（建议 20+）
- 在本项目目录执行：

```bash
npm install
npm run dev
```

打开终端提示的网址（通常是 `http://localhost:5173`）。

## 3. 核心数据模型
`Todo` 对象：
- `id: string`
- `text: string`
- `done: boolean`
- `createdAt: number`

本地存储键：`todo_app_items_v1`

核心函数：
- `loadTodos(): Todo[]`
- `saveTodos(todos: Todo[]): void`
- `render(todos: Todo[]): void`
- `addTodo(text: string): void`
- `toggleTodo(id: string): void`
- `deleteTodo(id: string): void`

## 4. 手动测试清单（验收标准）
1. 输入“买牛奶”并点击“添加”，列表新增 1 项。
2. 输入空格并点击“添加”，显示“内容不能为空”。
3. 勾选复选框，任务样式变为已完成（删除线）。
4. 点击“删除”，该项消失。
5. 添加 3 项后刷新页面，3 项仍存在。
6. 连续快速添加 5 次，不报错、不明显卡顿。

## 5. AI 协作话术模板（可直接复制）

### 阶段 1：需求卡片
```text
你是产品经理。请为“待办清单 Web App”输出一页 PRD：
1) 功能清单
2) 非功能要求（性能/易用性）
3) 验收标准
限制：只保留新增、切换完成、删除三个核心功能。
```

### 阶段 2：生成代码
```text
你是前端工程师。请使用 Vite + Vanilla JS 生成一个最小待办清单项目。
请按文件分段输出：index.html、style.css、main.js。
每个文件后面附“如何手动验证”。
要求：用 localStorage 持久化，空输入提示“内容不能为空”。
```

### 阶段 3：调试修复
```text
我遇到问题：
现象：<描述看到的错误>
期望：<描述你想要的行为>
报错：<粘贴控制台报错>
请你只给我“最小修改方案”，并明确改哪个文件哪几行。
```

### 阶段 4：复盘与下一版
```text
请基于我这次开发过程，输出复盘：
1) 有效提示词
2) 踩坑清单
3) 下一版迭代计划（搜索/筛选/拖拽排序）
按“优先级 + 工作量 + 风险”排序。
```

## 6. 上线发布（Netlify）
1. 新建 GitHub 仓库并推送代码。
2. 登录 Netlify，点击 `Add new site` -> `Import an existing project`。
3. 选择 GitHub 仓库。
4. 构建设置：
   - Build command: `npm run build`
   - Publish directory: `dist`
5. 点击 Deploy，等待完成后得到公网 URL。

## 7. 人和 AI 的分工（给零基础）
- 人负责：目标定义、验收判断、发布决策。
- AI 负责：代码草稿、解释报错、给出修复建议。

判断标准：
- “业务对不对”由人拍板。
- “代码怎么改”由 AI 提案。
