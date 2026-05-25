# Skill Poker Arena

![Skill Poker Arena Preview](docs/hero.svg)

**Skill Poker Arena** 是一个用于线下真实德州扑克牌桌的沉浸式技能抽卡辅助网站。它不负责发牌、比牌、下注或筹码结算，而是作为现场游戏体验的一部分，提供技能抽取、技能展示、技能图鉴和赛博赌场氛围。

项目目标是把传统线下德州扑克扩展成更有戏剧性和互动性的现场体验：玩家仍然使用真实扑克牌进行游戏，网站负责在关键时刻抽取技能牌，让每一局都产生可预期之外的策略变化。

## 项目定位

这是一个 **Texas Hold'em × Skill System × Immersive Interactive Experience** 网站。

它适合以下场景：

- 桌游聚会
- 德州扑克主题活动
- 展览互动装置
- 学院开放日互动展示
- 品牌活动体验区
- 线下沉浸式游戏现场

核心理念：

> 网站不是规则说明页，而是游戏仪式的一部分。

## 核心功能

### 沉浸式首页

首页使用黑金赛博赌场视觉风格，包含动态背景、粒子感网格、HUD 元素、悬浮扑克牌、筹码轨道和牌桌舞台。用户进入页面后能直接感受到紧张感、仪式感和竞技氛围。

### 技能抽卡系统

抽卡系统是网站核心。玩家点击 `DRAW SKILL` 后，网站会随机抽取一张技能牌，并通过翻转、发光、能量门和动态光效强化抽卡仪式感。

抽到的技能牌会展示：

- 技能名称
- 花色分类
- 稀有度
- 技能效果
- 使用时机
- 使用限制
- 战术建议

### 技能图鉴

技能图鉴按扑克牌花色分类整理：

- ♠ 黑桃：控制 / 压制 / 博弈
- ♥ 红桃：恢复 / 情报 / 逆转
- ♦ 方块：资源 / 筹码 / 利益
- ♣ 梅花：变化 / 混乱 / 操作
- 🃏 Joker：改命 / 破局 / 规则

图鉴采用折叠展开结构，便于现场主持人或玩家快速查找某一类技能。

## 技能系统

项目内置 54 张技能牌，包括标准 52 张扑克牌和大小王。

示例技能：

| 花色 | 技能 | 效果 |
| --- | --- | --- |
| ♠A | 命运裁决 | 指定一名玩家立即公开一张手牌 |
| ♥A | 第二人生 | 弃牌后可强制重新回到本轮游戏 |
| ♦K | 赌场老板 | 可重新决定本轮盲注额度 |
| ♣K | 世界重构 | 本轮所有公共牌重新洗牌并重发 |
| 🃏 大王 | 规则改写 | 临时修改一条本局规则并立即生效 |

这些技能的设计重点不是复杂规则，而是快速触发、强互动、强戏剧性和现场可执行。

## 视觉风格

设计方向：

- 黑金主色调
- 暗红辅助色
- 赛博赌场氛围
- 金属质感按钮
- HUD 界面
- 动态粒子与光效
- 玻璃拟态与金属拟态结合

参考气质：

- Casino Royale
- Cyberpunk 2077
- John Wick
- 高端赌场视觉系统
- 沉浸式互动装置

## 技术栈

| 类别 | 技术 |
| --- | --- |
| Framework | Next.js |
| Language | TypeScript |
| UI | React |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Icons | lucide-react |
| Package Manager | pnpm |

## 本地运行

确保已经安装 Node.js 和 pnpm。

```powershell
pnpm install
pnpm dev
```

默认访问：

```text
http://localhost:3000
```

## 构建

```powershell
pnpm build
```

构建通过后，可以部署到 Vercel、Netlify 或任何支持 Next.js 的平台。

## 部署到 Vercel

推荐使用 Vercel 部署，因为项目基于 Next.js。

1. 将仓库导入 Vercel
2. Framework Preset 选择 `Next.js`
3. Install Command 使用 `pnpm install`
4. Build Command 使用 `pnpm build`
5. 点击 Deploy

部署完成后，Vercel 会生成一个公网访问地址。

## 项目结构

```text
.
├── app/
│   ├── globals.css      # 全局样式、视觉系统、动效
│   ├── icon.svg         # 网站图标
│   ├── layout.tsx       # Next.js 根布局
│   └── page.tsx         # 首页、抽卡系统、技能图鉴
├── docs/
│   └── hero.svg         # README 预览图
├── prd.docx             # 原始需求文档
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## 适用方式

现场建议由主持人或玩家打开网站：

1. 线下使用真实扑克牌进行德州扑克
2. 在约定阶段点击网站抽取技能牌
3. 根据网站展示的技能效果在线下执行
4. 技能使用后继续回到真实牌桌流程

网站只增强互动和氛围，不替代真实牌桌规则。

## License

当前项目用于课程、展览、桌游活动或个人原型展示。正式商业使用前建议补充完整版权和玩法授权说明。
