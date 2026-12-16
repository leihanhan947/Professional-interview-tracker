# InterviewTrack 面试追踪器

一个记录求职投递、跟进面试进度的本地网页应用。数据只存在你自己的浏览器里，不用注册账号，也不上传服务器。

**[在线预览](https://leihanhan947.github.io/Professional-interview-tracker/)** · 打开即可体验，数据保存在你自己的浏览器中，不会上传。

## 为什么做这个

投简历这件事，难的不是投，是投完之后记不住：哪家投了、投的什么岗位、面到哪一轮、什么时候该跟进。表格太散，备忘录太乱，招聘平台的「投递记录」又只覆盖它自己平台上的岗位。

InterviewTrack 把这些放到一块看板里。投了什么、走到哪步、下一步做什么，打开就能看到。所有数据留在本机浏览器，不经过第三方。

## 功能

- **投递记录**：公司、岗位、级别、用工类型、薪资范围、优先级、标签、备注，一次记全
- **状态流转**：已投递 → 笔试 → 初筛 → 面试中 → 面试成功 → Offer，每个阶段下还能记细分状态
- **三种视图**：概览（统计卡片 + 阶段转化柱状图 + 最新动态）、列表（搜索与筛选）、看板（按阶段分栏）
- **面试细节**：单独记录每轮面试的时间、面试官、地点和反馈
- **本地存储**：基于 IndexedDB，刷新或关掉浏览器数据都还在
- **导入导出**：JSON 备份与恢复，CSV 导出报表

## 技术栈

React 19 · TypeScript 5.8 · Vite 6 · Tailwind CSS（CDN）· Recharts · lucide-react

没有后端，没有数据库服务。构建产物是纯静态文件，丢到任意静态托管都能跑。

## 快速开始

需要 Node.js 18 或更高版本。

```bash
git clone https://github.com/leihanhan947/Professional-interview-tracker.git
cd Professional-interview-tracker
npm install
npm run dev
```

浏览器打开 http://localhost:3000 。

生产构建：

```bash
npm run build
npm run preview
```

## 使用说明

1. 首次打开会自动初始化本地数据库，点右上角「新增投递」开始记第一条。
2. 公司名和岗位名必填，其余字段按需要补充。
3. 状态分主状态和细分状态：主状态决定记录出现在看板哪一列，细分状态补充进度（例如「面试中」下标注「二面」）。切换主状态会清空细分状态，避免出现无效组合。
4. 概览页的柱状图按六个阶段统计数量，点「最新动态」里的任意一条可以直接编辑。
5. 侧边栏底部的两个按钮分别用于导出和导入 JSON 备份。换浏览器或换电脑前记得先导出。
6. 手机上用底部标签栏在概览、列表、看板之间切换，布局会自动适配。

## 数据存储

数据保存在浏览器 IndexedDB 的 `InterviewTracker` 库中，不会发往任何服务器。这意味着：

- 换浏览器、换设备或清理浏览器数据都会导致记录丢失，重要数据请定期导出 JSON
- 多设备之间不会自动同步
- 无痕模式下可能无法持久化

## 项目结构

```
.
├── App.tsx                 主界面：布局、统计、筛选、看板
├── types.ts                数据类型定义
├── index.tsx               应用入口
├── index.html              HTML 入口
├── components/
│   ├── Icons.tsx           图标统一导出
│   ├── InterviewCard.tsx   投递卡片
│   ├── InterviewForm.tsx   新增 / 编辑表单
│   └── StatCard.tsx        统计卡片
├── services/
│   ├── db.ts               IndexedDB 读写封装
│   └── export.ts           JSON / CSV 导入导出
└── vite.config.ts          Vite 配置
```

## 已知限制

- 「已拒绝」目前按细分状态统计，没有单独作为主状态
- 没有账号和云同步，数据只在这台设备的这个浏览器里
- Tailwind 通过 CDN 引入，离线环境下样式会失效
