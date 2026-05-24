# 看球 (Kanqiu) 项目评审文档

> 项目根目录: `e:/vibe coding/kanqiu/src/`  
> 技术栈: React 18 + TypeScript + Vite + Tailwind CSS + Zustand + React Router v6  
> 76 个源文件 · 10 个路由页面 · 40+ 组件 · 5 个 Zustand stores

---

## 一、架构概览

### 1.1 数据流

```
Pages → Zustand Stores → API Services → Mock Handlers → Mock Data
                                              ↓
                                     [预留真实 API 接口]
```

- 通过 `.env` 中 `VITE_USE_MOCK=true/false` 控制 Mock/真实 API 切换
- 所有 API 调用经过 Axios 实例，统一处理 auth token 注入和错误标准化
- Mock 层模拟 200-600ms 网络延迟

### 1.2 入口文件

| 文件 | 职责 |
|------|------|
| [src/main.tsx](src/main.tsx) | 应用入口，`BrowserRouter` + `StrictMode` 包裹 |
| [src/App.tsx](src/App.tsx) | 路由定义，全部页面 `React.lazy()` 按需加载 |
| [src/vite-env.d.ts](src/vite-env.d.ts) | Vite 环境变量类型声明 |

---

## 二、路由与页面设计

### 2.1 路由表（共 9 + 1 个路由）

| 路径 | 页面组件 | 页面职责 |
|------|----------|----------|
| `/` | [HomePage](src/pages/HomePage.tsx) | 首页聚合：直播中比赛 + 头条新闻 + 即将开始 + 最新新闻 |
| `/matches` | [MatchesPage](src/pages/MatchesPage.tsx) | 赛事浏览：日期/赛事/状态三维筛选 |
| `/matches/:matchId` | [MatchDetailPage](src/pages/MatchDetailPage.tsx) | 比赛详情：时间线/数据统计/历史交锋/阵容 四Tab |
| `/news` | [NewsPage](src/pages/NewsPage.tsx) | 新闻列表：8 种分类 Tab + 无限滚动 |
| `/news/:newsId` | [NewsDetailPage](src/pages/NewsDetailPage.tsx) | 文章详情：富文本内容 + 标签 + 作者信息 |
| `/search` | [SearchPage](src/pages/SearchPage.tsx) | 全局搜索：300ms 防抖 + 球队/比赛/新闻 三类结果 |
| `/login` | [LoginPage](src/pages/LoginPage.tsx) | 登录：用户名 + 密码 |
| `/register` | [RegisterPage](src/pages/RegisterPage.tsx) | 注册：用户名 + 邮箱 + 密码 + 确认密码 |
| `/profile` | [ProfilePage](src/pages/ProfilePage.tsx) | 个人中心：用户信息 + 收藏球队管理 + 退出 |
| `*` | [NotFoundPage](src/pages/NotFoundPage.tsx) | 404 页面 |

### 2.2 导航结构

```
桌面端 (≥1024px):               移动端 (<1024px):
┌─────────────────────┐         ┌─────────────────────┐
│ Header (顶部导航)    │         │ Header (顶部导航)    │
├──────┬──────────────┤         ├─────────────────────┤
│      │               │         │                     │
│Sidebar│  页面内容     │         │     页面内容         │
│(左侧) │  <Outlet />  │         │                     │
│      │               │         ├─────────────────────┤
│      │               │         │ BottomNav (底Tab)   │
└──────┴──────────────┘         └─────────────────────┘
```

---

## 三、核心页面 UI 设计（评审重点）

### 3.1 首页 (HomePage)

**文件**: [src/pages/HomePage.tsx](src/pages/HomePage.tsx)

**布局结构** (垂直排列):
1. **直播中区域** (条件显示) — 红色脉动圆点标题 + 横向滚动紧凑比赛卡片
2. **头条新闻** — 全宽 Hero 卡片，渐变遮罩 + 底部文字
3. **即将开始区域** — 日历图标标题 + 横向滚动紧凑比赛卡片
4. **最新新闻区域** — 报纸图标标题 + 2-3列网格新闻卡片 + "查看更多"链接

**UI 关键点**:
- 横向滚动区域使用 `overflow-x-auto` + `-mx-4 px-4` 实现边缘对齐
- 紧凑比赛卡片: `min-w-[180px] max-w-[200px]`
- 骨架屏在加载期间展示
- 每个区域使用统一的 `.section-title` 样式（flex + gap + 粗体）

**状态覆盖**: 无直播比赛时不显示直播区 / 加载中显示骨架屏 / 新闻为空时有更多链接引导

### 3.2 赛事列表页 (MatchesPage)

**文件**: [src/pages/MatchesPage.tsx](src/pages/MatchesPage.tsx)

**布局结构**:
```
标题 "赛事"
├── MatchFilterBar (筛选项)
│   ├── 日期横滚片: [3天前] [前天] [昨天] [今天] [明天] ... [7天后]
│   ├── 赛事下拉框: 全部赛事 / 世界杯 / 英超 / 西甲 / ...
│   └── 状态分段控件: [全部] [直播中] [已结束] [未开始]
└── DateGroupedMatchList (按日期分组)
    ├── 日期标题: "今天" 2026-05-24
    │   ├── MatchCard (完整版)
    │   └── MatchCard (完整版)
    ├── 日期标题: "明天" 2026-05-25
    │   └── ...
    └── ...
```

**UI 关键点**:
- 日期片: 选中态 `bg-primary-500 text-white`，未选中 `bg-gray-100`
- 赛事下拉框: 原生 `<select>` 元素，暗色模式适配
- 状态分段: iOS 风格分段控件，白底/灰底切换
- 比赛卡片: 圆形队徽(缩写) + 队名 + 比分/VS + 时间 + 场馆信息
- 加载中: 4个 MatchCardSkeleton 占位
- 空状态: 图标 + "暂无比赛" + 说明文字
- 错误状态: 警告图标 + 错误信息 + "重新加载"按钮

### 3.3 比赛详情页 (MatchDetailPage)

**文件**: [src/pages/MatchDetailPage.tsx](src/pages/MatchDetailPage.tsx)

**布局结构** (自上而下):
```
[← 返回] 
┌─────── 比赛头部卡片 ───────┐
│  赛事简称 · 阶段   [直播标识/状态徽章] [收藏星标] │
│                                 │
│    队徽    比分     队徽        │
│  阿根廷  2 : 1  塞内加尔       │
│   半场 1:0                      │
│                                 │
│  [控球率] [射门] [射正] [角球] [黄牌]  ← 横滚速览 │
│                                 │
│  MetLife Stadium · New York ... │
└────────────────────────────────┘
┌─── Tab 栏 ─────────────────────┐
│ [时间线] [数据统计] [历史交锋] [阵容] │
└────────────────────────────────┘
┌─── Tab 内容区 ─────────────────┐
│  (根据选中Tab渲染)              │
└────────────────────────────────┘
```

**四个 Tab 各自的 UI**:

| Tab | 组件 | UI 描述 |
|-----|------|---------|
| **时间线** | [MatchTimeline](src/components/match/MatchTimeline.tsx) | 中央竖线 + 事件左右交替排列。主队事件在左，客队在右。进球高亮红色，每分钟用圆形徽章标注。emoji 图标区分事件类型(⚽🟨🟥🔄) |
| **数据统计** | [MatchStats](src/components/match/MatchStats.tsx) | 10 项统计数据，每项双柱状图(主队绿色左对齐/客队灰色右对齐)。标签居中。含控球率/射门/射正/角球/犯规/黄牌/红牌/越位/传球/传球成功率 |
| **历史交锋** | [HeadToHead](src/components/match/HeadToHead.tsx) | 三栏汇总(主胜-绿/平-灰/客胜-红) + 近期5场历史列表，每场含日期/赛事/比分 |
| **阵容** | [LineupDisplay](src/components/match/LineupDisplay.tsx) | 按位置分组(门将/后卫/中场/前锋)，首发2-3列网格(号码牌+姓名)，替补圆角药丸标签 |

**UI 关键点**:
- 收藏星标: 已收藏 `★` 金色，未收藏 `☆` 灰色，仅登录用户可见
- 比分在直播中变为红色
- 快速统计栏横向滚动
- Tab 切换使用分段控件样式
- 返回按钮使用 `navigate(-1)`

### 3.4 新闻列表页 (NewsPage)

**文件**: [src/pages/NewsPage.tsx](src/pages/NewsPage.tsx)

**布局**:
```
标题 "新闻"
├── NewsCategoryTabs (横滚分类)
│   [全部] [快讯] [战报] [转会] [专题] [战术] [采访] [伤病]
└── NewsList (新闻网格)
    ├── 2列(桌面) / 1列(移动) 网格布局
    ├── 每张NewsCard: 80×80缩略图 + 标题(2行截断) + 分类标签 + 时间 + 阅读数
    ├── 加载更多按钮 (hasMore=true时)
    └── 无限滚动: 点击加载下一页，追加到列表尾部
```

**状态覆盖**: 加载中骨架屏 / 空分类提示 / 错误重试

### 3.5 新闻详情页 (NewsDetailPage)

**文件**: [src/pages/NewsDetailPage.tsx](src/pages/NewsDetailPage.tsx)

**布局**:
```
[← 返回]
┌─── 文章头部 ───────────────┐
│ [战报] (分类标签-绿色)       │
│                             │
│ 文章标题 (2xl 粗体)         │
│                             │
│ [头像] 作者名 · 时间 · 阅读 · 评论 │
│                             │
│ #世界杯 #阿根廷 #梅西  ...   │
└─────────────────────────────┘
┌─── 文章正文 ───────────────┐
│ <p>段落一</p>                │
│ <p>段落二</p>                │
│ ...                         │
└─────────────────────────────┘
```

**UI 关键点**:
- 内容通过 `dangerouslySetInnerHTML` 渲染，使用 `prose prose-sm` 排版类
- **注意**: 接入真实数据时需 HTML 消毒处理

### 3.6 搜索页 (SearchPage)

**文件**: [src/pages/SearchPage.tsx](src/pages/SearchPage.tsx)

**布局**:
```
┌── 搜索输入框(自动聚焦) ────┐
│ 🔍 搜索球队、赛事、新闻…     │
└───────────────────────────┘

[未输入时] 搜索历史:
  [历史1] [历史2] [历史3] ...

[搜索中] Loading 旋转器

[搜索完成] 三类结果:
  ┌─ 球队 (如有) ─────────────┐
  │  [ARG 阿根廷] [BRA 巴西]  │
  └───────────────────────────┘
  ┌─ 比赛 (如有) ─────────────┐
  │  MatchCard × N            │
  └───────────────────────────┘
  ┌─ 新闻 (如有) ─────────────┐
  │  NewsCard × N             │
  └───────────────────────────┘

[无结果] "未找到与 'xxx' 相关的结果"
```

**UI 关键点**:
- 搜索框 `rounded-full` 胶囊形，搜索中右侧显示小旋转器
- 300ms 防抖减少搜索请求
- 搜索历史从 localStorage 加载，最多 10 条，点击可重搜
- 支持 URL 参数 `?q=xxx` 直接搜索

### 3.7 登录/注册页

**文件**: [LoginPage](src/pages/LoginPage.tsx) / [RegisterPage](src/pages/RegisterPage.tsx)

**共同 UI**:
- 居中布局 (`min-h-[60vh]` 垂直居中)
- 品牌区: "看球" (primary 绿) + 副标题
- 白色卡片表单 (`max-w-sm`)
- 输入框: 圆角边界 + focus 绿色环
- 提交按钮: `btn-primary` 全宽
- 底部切换链接

**注册额外**: 邮箱字段 / 确认密码 / 密码长度≥6校验 / 错误信息红色提示

### 3.8 个人中心页 (ProfilePage)

**文件**: [src/pages/ProfilePage.tsx](src/pages/ProfilePage.tsx)

**布局** (最大宽度 `max-w-2xl`):
```
┌── 用户信息卡片 ───────────┐
│ [头像圆形]  用户名          │
│             邮箱            │
│             加入日期        │
└────────────────────────────┘
┌── 收藏球队 ───────────────┐
│ 点击选择你关注的球队       │
│ [ARG 阿根廷 ✓] [BRA 巴西]  │
│ [FRA 法国] [ENG 英格兰] ...│
│ (32个球队可切换选择)        │
└────────────────────────────┘
[退出登录] (红色边框按钮)
```

**UI 关键点**:
- 未认证时自动跳转 `/login`
- 收藏球队用 toggle 交互: 已选绿色+勾，未选灰色
- 退出按钮红色警示色

---

## 四、通用组件 (Common Components)

| 组件 | 文件 | UI 描述 |
|------|------|---------|
| **Layout** | [Layout.tsx](src/components/common/Layout.tsx) | 全局外壳，Header + Sidebar/BottomNav + `<Outlet>` + ToastContainer |
| **Header** | [Header.tsx](src/components/common/Header.tsx) | h-14 粘性顶栏，品牌logo + 桌面搜索框 + 移动搜索图标 + 登录按钮/用户下拉 |
| **Sidebar** | [Sidebar.tsx](src/components/common/Sidebar.tsx) | 桌面左侧导航(w-60)/移动抽屉(从左侧滑入)，5个导航项带 SVG 图标，选中项绿色填充 |
| **BottomNav** | [BottomNav.tsx](src/components/common/BottomNav.tsx) | 移动端底部固定导航栏，4个Tab(首页/赛事/新闻/我的)，选中绿色 |
| **SearchBar** | [SearchBar.tsx](src/components/common/SearchBar.tsx) | 圆形搜索输入框，左搜索图标，提交跳转 `/search?q=xxx` |
| **Card** | [Card.tsx](src/components/common/Card.tsx) | 通用卡片容器，圆角阴影，hover 增强阴影 |
| **Badge** | [Badge.tsx](src/components/common/Badge.tsx) | 状态徽章，4种变体(default/live带脉动点/finished/scheduled) |
| **Loading** | [Loading.tsx](src/components/common/Loading.tsx) | 旋转加载圈，支持 fullScreen 模式 |
| **EmptyState** | [EmptyState.tsx](src/components/common/EmptyState.tsx) | 空数据占位，图标+标题+描述 |
| **ErrorState** | [ErrorState.tsx](src/components/common/ErrorState.tsx) | 错误状态，警告图标+信息+重试按钮 |
| **Modal** | [Modal.tsx](src/components/common/Modal.tsx) | 模态框，半透明遮罩+居中面板，body滚动锁定 |
| **Toast** | [Toast.tsx](src/components/common/Toast.tsx) | 右上角通知弹窗，3种颜色(success/error/info)，3秒自动消失带滑出动画 |

---

## 五、比赛相关组件

| 组件 | 文件 | 功能描述 |
|------|------|----------|
| **MatchCard** | [MatchCard.tsx](src/components/match/MatchCard.tsx) | 核心比赛卡片。**full**: 完整信息(赛事/阶段/队徽/队名/比分/半场/场馆)。**compact**: 紧凑版(缩写名+比分+直播分钟)，用于横向滚动区域 |
| **MatchCardSkeleton** | [MatchCardSkeleton.tsx](src/components/match/MatchCardSkeleton.tsx) | 卡片加载骨架屏 |
| **MatchFilterBar** | [MatchFilterBar.tsx](src/components/match/MatchFilterBar.tsx) | 赛事筛选栏：日期片(前3天→后7天) + 赛事下拉 + 状态分段控件 |
| **DateGroupedMatchList** | [DateGroupedMatchList.tsx](src/components/match/DateGroupedMatchList.tsx) | 按日期分组渲染比赛列表，每组有日期标题 + 比赛卡片列表 |
| **LiveIndicator** | [LiveIndicator.tsx](src/components/match/LiveIndicator.tsx) | 直播标识：红色脉动圆点 + "LIVE" + 分钟数 |
| **ScoreDisplay** | [ScoreDisplay.tsx](src/components/match/ScoreDisplay.tsx) | 大比分显示，直播中红色，null 显示 "-" |
| **MatchQuickStats** | [MatchQuickStats.tsx](src/components/match/MatchQuickStats.tsx) | 5项快速统计横滚条(控球率/射门/射正/角球/黄牌) |
| **MatchTimeline** | [MatchTimeline.tsx](src/components/match/MatchTimeline.tsx) | 比赛事件时间线。中线+左右交替事件。进球红色高亮，emoji区分事件类型 |
| **MatchStats** | [MatchStats.tsx](src/components/match/MatchStats.tsx) | 10项统计数据双柱状图(主队绿色/客队灰色) |
| **HeadToHead** | [HeadToHead.tsx](src/components/match/HeadToHead.tsx) | 历史交锋：三栏汇总(主胜/平/客胜) + 近5场比赛列表 |
| **LineupDisplay** | [LineupDisplay.tsx](src/components/match/LineupDisplay.tsx) | 阵容展示：按位置分组(门将/后卫/中场/前锋)，号码牌+姓名，替补药丸标签 |

---

## 六、新闻相关组件

| 组件 | 文件 | 功能描述 |
|------|------|----------|
| **FeaturedNews** | [FeaturedNews.tsx](src/components/news/FeaturedNews.tsx) | 头条 Hero 卡片：全宽，渐变遮罩使标题可读，分类标签+标题+作者+时间 |
| **NewsCard** | [NewsCard.tsx](src/components/news/NewsCard.tsx) | 新闻列表卡片：横向排列(80×80缩略图+标题2行截断+分类标签+相对时间+阅读数) |
| **NewsCardSkeleton** | [NewsCardSkeleton.tsx](src/components/news/NewsCardSkeleton.tsx) | 新闻卡片加载骨架屏 |
| **NewsCategoryTabs** | [NewsCategoryTabs.tsx](src/components/news/NewsCategoryTabs.tsx) | 分类标签栏：8个横滚 pill 按钮，选中绿色填充 |
| **NewsList** | [NewsList.tsx](src/components/news/NewsList.tsx) | 新闻列表容器：2列网格 + 骨架屏 + 空状态 + 加载更多按钮 |

---

## 七、用户相关组件

| 组件 | 文件 | 功能描述 |
|------|------|----------|
| **UserProfileDropdown** | [UserProfileDropdown.tsx](src/components/user/UserProfileDropdown.tsx) | 头像按钮下拉菜单：用户名首字母圆形 + 用户名/邮箱 + 个人中心链接 + 退出登录 |
| **FavoriteTeamsManager** | [FavoriteTeamsManager.tsx](src/components/user/FavoriteTeamsManager.tsx) | 32队收藏管理器：toggle 药丸按钮，已选绿色+勾 ✓ |

---

## 八、状态管理 (Zustand Stores)

### 8.1 各 Store 职责

| Store | 文件 | 管理状态 | 核心 Actions |
|-------|------|----------|-------------|
| **uiStore** | [uiStore.ts](src/stores/uiStore.ts) | 侧边栏开关、主题(亮/暗)、Toast通知列表 | `toggleSidebar`, `setTheme`, `addToast`, `removeToast` |
| **authStore** | [authStore.ts](src/stores/authStore.ts) | 用户信息、Token、认证状态、收藏偏好 | `login`, `register`, `logout`, `toggleFavoriteTeam`, `loadFromStorage` |
| **matchStore** | [matchStore.ts](src/stores/matchStore.ts) | 比赛列表、直播比赛、筛选条件(日期/赛事/状态) | `fetchMatches`, `fetchLiveMatches`, `setDate`, `setCompetition`, `setStatus`, `updateLiveScore` |
| **matchDetailStore** | [matchDetailStore.ts](src/stores/matchDetailStore.ts) | 单场比赛详情、事件/统计/H2H/阵容、当前Tab | `fetchMatchDetail`, `setActiveTab`, `updateFromLive` |
| **newsStore** | [newsStore.ts](src/stores/newsStore.ts) | 新闻列表、头条、当前文章、分类、分页 | `fetchNewsList`, `fetchFeaturedNews`, `fetchArticleDetail`, `loadMore`, `setCategory` |
| **searchStore** | [searchStore.ts](src/stores/searchStore.ts) | 搜索关键词、三类结果、搜索历史 | `performSearch`, `clearResults`, `loadHistory` |

### 8.2 状态设计特点

- **持久化**: authStore 的用户/token/preferences 和 uiStore 的 theme 写入 localStorage
- **跨 Store 通信**: authStore 直接调用 `useUIStore.getState().addToast()` 显示通知
- **筛选自动刷新**: matchStore 的 `setDate`/`setCompetition`/`setStatus` 会自动触发 `fetchMatches`
- **乐观更新**: `updateLiveScore` 直接修改 store 中的比分/分钟数据，不等待网络请求

---

## 九、数据层 (Mock & API)

### 9.1 Mock 数据规模

| 数据类型 | 文件 | 规模 |
|----------|------|------|
| 球队 | [mock/teams.ts](src/mock/teams.ts) | 32 支国家队(FIFA排名1-32)，分为A-H共8组；8支强队有详细球员名单(每队8-11人) |
| 比赛 | [mock/matches.ts](src/mock/matches.ts) | 18 场世界杯小组赛(A-E组) + 2 场英超；含比分/事件/统计/H2H/阵容 |
| 新闻 | [mock/news.ts](src/mock/news.ts) | 15 篇中文新闻(战报/转会/伤病/战术/采访/专题/快讯)，含完整HTML正文 |

### 9.2 数据生成策略

- **比分算法**: 基于 FIFA 排名差值的确定性随机(seed 编码在球队名+日期中)
- **比赛状态**: 相对于当前时间动态计算——未来的为 SCHEDULED，1.75 小时内的为直播中(分钟实时推进)，更早的为 FINISHED
- **直播模拟**: `simulateLiveTick()` 每 30 秒调用一次，分钟+1，5%概率随机进球

### 9.3 API 层结构

| 文件 | 导出函数 |
|------|----------|
| [api/client.ts](src/api/client.ts) | Axios 实例(含 auth 拦截器和错误标准化) |
| [api/matches.ts](src/api/matches.ts) | `getMatches`, `getLiveMatches`, `getMatchDetail`, `getMatchEvents`, `getMatchStatistics`, `getHeadToHead`, `searchMatches` |
| [api/news.ts](src/api/news.ts) | `getNewsList`, `getFeaturedNews`, `getNewsDetail`, `searchNews` |
| [api/search.ts](src/api/search.ts) | `search` (返回 matches + teams + news) |
| [api/user.ts](src/api/user.ts) | `login`, `register` (当前未被使用，authStore 自行实现 mock) |

---

## 十、工具函数

| 文件 | 功能 | 关键函数 |
|------|------|----------|
| [utils/cn.ts](src/utils/cn.ts) | Tailwind 类名合并 | `cn()` = `twMerge(clsx(...))` |
| [utils/formatDate.ts](src/utils/formatDate.ts) | 中文本地化日期 | `formatMatchTime`, `formatMatchDate`(今天/明天/后天), `formatRelativeTime`(X分钟前) |
| [utils/formatScore.ts](src/utils/formatScore.ts) | 比分格式化 | `formatScore`("2 : 1" 或 "vs"), `hasScore` |
| [utils/statusMapper.ts](src/utils/statusMapper.ts) | 比赛状态映射 | `getStatusLabel`(中文标签), `isLive`(是否直播中), `getStatusColor`(颜色类) |
| [utils/storage.ts](src/utils/storage.ts) | localStorage 安全封装 | `getStorageItem<T>`, `setStorageItem`, `removeStorageItem`(均含try-catch) |

---

## 十一、样式系统

### 11.1 色彩方案

```
主色 (Primary):    #00A86B  体育绿    → 品牌色、按钮、选中态、主队统计条
强调色 (Accent):   #FF4444  红色      → 直播标识、错误、客队在H2H
                   #FFD700  金色      → 收藏星标
                   #FF8C00  橙色      → 黄牌相关
亮色背景:           #FFFFFF / #F5F5F5
暗色背景:           #1A1A2E / #252540
```

### 11.2 响应式断点

```
Mobile:  < 768px    → BottomNav(底Tab) + 单列布局
Tablet:  768-1024px → 两列网格
Desktop: ≥ 1024px   → Sidebar(左侧导航) + 多列布局
```

### 11.3 自定义动画

| 动画名称 | 文件 | 用途 |
|----------|------|------|
| `pulse-live` | [animations.css](src/styles/animations.css) | 直播红色圆点脉动效果 |
| `score-change` | [animations.css](src/styles/animations.css) | 比分变化放大+变红效果 |
| `slide-in/out-right` | [animations.css](src/styles/animations.css) | Toast 滑入滑出 |
| `fade-in` | [tailwind.config.js](tailwind.config.js) | 页面淡入 |
| `slide-up` | [tailwind.config.js](tailwind.config.js) | 元素上滑显现 |

### 11.4 全局组件样式

- `.btn-primary`: 绿色圆角按钮，hover/active/disabled 状态
- `.btn-outline`: 灰色边框按钮
- `.card`: 白色圆角卡片，shadow + hover 增强
- `.section-title`: 区域标题(flex + 粗体)

### 11.5 暗色模式

- 通过 Tailwind `class` 策略切换
- `<html>` 元素上的 `.dark` class 控制
- 主题持久化到 localStorage
- 模块级初始化代码在 uiStore 加载时应用已保存主题

---

## 十二、自定义 Hooks

| Hook | 文件 | 功能 |
|------|------|------|
| `useLiveUpdates(enabled)` | [hooks/useLiveUpdates.ts](src/hooks/useLiveUpdates.ts) | 30秒轮询直播比赛数据，返回 liveMatches 数组，组件卸载自动清除 |
| `useMediaQuery(query)` | [hooks/useMediaQuery.ts](src/hooks/useMediaQuery.ts) | 响应式媒体查询，SSR 安全 |

---

## 十三、类型系统

| 文件 | 定义内容 |
|------|----------|
| [types/match.ts](src/types/match.ts) | `MatchStatus`(12个枚举)、`MatchEventType`(7个枚举)、`Score`, `Team`, `Player`, `MatchEvent`, `MatchStatistics`, `Lineup`, `HeadToHeadRecord`, `MatchSummary`, `Match` |
| [types/competition.ts](src/types/competition.ts) | `Competition`(id/name/shortName/logo/country/season/type) |
| [types/news.ts](src/types/news.ts) | `NewsCategory`(7个联合类型+中文标签映射)、`Author`, `NewsArticle` |
| [types/user.ts](src/types/user.ts) | `User`, `UserPreferences`, `DEFAULT_PREFERENCES` |
| [types/api.ts](src/types/api.ts) | `ApiResponse<T>`, `PaginatedResponse<T>`, `MatchQueryParams`, `SearchResults` |

---

## 十四、已知问题与待改进项

| 序号 | 问题 | 严重程度 | 描述 |
|------|------|----------|------|
| 1 | **队徽/Logo 为空** | 中 | 所有 Team 和 Competition 的 logo 字段为空字符串，UI 显示缩写文字作为替代 |
| 2 | **无真实 API 对接** | 中 | `VITE_USE_MOCK=false` 时所有 API 调用抛出 "Real API not implemented" |
| 3 | **HTML 安全问题** | 中 | NewsDetailPage 使用 `dangerouslySetInnerHTML`，生产环境需 HTML 消毒(如 DOMPurify) |
| 4 | **userApi 未使用** | 低 | `api/user.ts` 定义了 login/register 但 authStore 直接实现 mock 逻辑 |
| 5 | **Card 组件手感** | 低 | Card 始终应用 `cursor-pointer`，即使没有 onClick |
| 6 | **CSS 全局污染风险** | 低 | animations.css 中的 `.live-pulse` 等是全局类，可能被意外覆盖 |
| 7 | **无错误边界** | 中 | 没有 React Error Boundary，组件崩溃会导致白屏 |
| 8 | **无测试** | 中 | 没有任何单元测试或集成测试 |
| 9 | **返回导航** | 低 | `navigate(-1)` 在用户直接访问详情页时可能跳转到外部站点 |
| 10 | **主题初始化时机** | 低 | uiStore.ts 的模块级主题初始化在 import 时执行，早于 React 渲染，可能导致闪屏 |
| 11 | **HTTP 空chunk** | 低 | 构建输出中 axios http 模块被独立分割为一个空 chunk |
| 12 | **无 README** | 低 | 没有开发者文档 |

---

## 十五、构建验证

```
$ npm run build
✓ tsc -b            → TypeScript 零错误
✓ vite build        → 113 modules transformed, 848ms
✓ 输出文件总大小    → ~250KB (gzipped ~90KB)
  - vendor chunk    → 164KB (React + deps)
  - main index      → 38KB
  - mock handlers   → 20KB
  - 各页面按需拆分  → 0.5-14KB each
```

开发服务器: `http://localhost:3000/` (运行中)

---

> 评审文档生成时间: 2026-05-24  
> 项目总文件数: 76  
> TypeScript 编译: 通过 (零错误)  
> 生产构建: 通过 (零错误，零警告)
