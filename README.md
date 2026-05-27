# 出门问问 AI 驱动组织人效提升 80% - 实战复盘网站

这是一个展示出门问问(Mobvoi)如何通过 AI 技术驱动组织变革、实现人效提升 80% 的单页网站项目。

## 项目简介

本网站完整记录了出门问问从 2024 年末到 2025 年的 AI 组织化转型历程，包括：
- **第一阶段**：AI 尝鲜期 - 工具混用探索
- **第二阶段**：AI 共生期 - Context 积累与 TicNote 实践
- **第三阶段**：超级个体形成 - CodeBanana 协作革命

## 核心特性

✨ **动态数据可视化**
- 使用 Chart.js 展示人员与成本下降趋势
- 交互式图表，点击节点查看详细数据

🎨 **现代化设计**
- 响应式布局，完美适配桌面和移动设备
- 渐变色背景与卡片式布局
- 平滑滚动与动画效果

📱 **完整内容展示**
- 3 个阶段的详细案例分析
- 真实业务场景与解决方案
- TicNote Pods 硬件产品介绍

## 技术栈

- **框架**: Next.js 15.3.4 (React 19)
- **构建工具**: Turbopack
- **样式**: CSS Modules + CSS Variables
- **图表**: Chart.js 4.4.1
- **TypeScript**: 严格模式

## 快速开始

### 前置要求

- Node.js 20+ 
- npm 或 yarn

### 安装依赖

```bash
npm install --legacy-peer-deps
```

### 开发模式

```bash
# 启动开发服务器（默认端口 3000）
npm run dev

# 指定端口启动
PORT=8002 npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看网站。

### 生产构建

```bash
# 构建生产版本
npm run build

# 启动生产服务器
npm start
```

## 项目结构

```
mobvoi-ai-report/
├── src/
│   └── app/
│       ├── page.tsx          # 主页面组件
│       ├── page.css          # 页面样式
│       ├── layout.tsx        # 根布局
│       └── globals.css       # 全局样式
├── public/
│   └── images/               # 图片资源目录
│       └── README.md         # 图片文件说明
├── package.json              # 项目配置
└── README.md                 # 项目文档
```

## 图片资源

项目引用了多张展示图片，请将图片文件放置在 `public/images/` 目录中。详细的图片列表和说明请查看：

📄 [public/images/README.md](public/images/README.md)

### 必需的图片文件（共 21 张）

- AGI 组织架构图
- Context 原理与 TicNote 功能介绍（3 张）
- 项目化实践案例（3 张）
- 产品设计案例（4 张）
- 法务专项案例（2 张）
- 飞书集成案例（4 张）
- 深度研究功能展示（2 张）

**注意**：即使没有图片，网站也能正常运行，只是会显示图片加载失败的占位符。

## 可用脚本

```bash
npm run dev      # 启动开发服务器（支持热重载）
npm run build    # 构建生产版本
npm start        # 启动生产服务器
npm run lint     # 运行 ESLint 代码检查
```

## 核心功能说明

### 1. 动态图表

页面包含一个交互式折线图，展示 2024-2025 年间的人员数量与成本变化趋势：
- 双 Y 轴显示（左侧：人数，右侧：成本）
- 平滑曲线与数据点
- 悬停显示详细数值

### 2. 响应式设计

- 桌面端：双栏/四栏图片网格
- 移动端：单栏布局，图表高度自适应
- 断点：768px

### 3. 样式系统

使用 CSS Variables 实现主题色管理：
```css
--primary-color: #0056b3;    /* 科技蓝 */
--accent-color: #00d2aa;     /* 问问绿 */
--secondary-color: #0f2027;  /* 深色背景 */
```

## 环境变量

无需配置环境变量，项目开箱即用。

如需修改端口，可在启动时指定：
```bash
PORT=8080 npm run dev
```

## 浏览器支持

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- 移动端浏览器

## 性能优化

- ✅ Turbopack 快速构建
- ✅ 图片懒加载
- ✅ CSS 按需加载
- ✅ Chart.js 动态导入

## 故障排除

### 问题：端口被占用

```bash
# 检查端口占用
netstat -tuln | grep :3000

# 杀死占用进程
kill -9 <PID>

# 或使用其他端口
PORT=8080 npm run dev
```

### 问题：图片不显示

1. 检查图片文件是否放在 `public/images/` 目录
2. 确认文件名与代码中的引用完全一致（区分大小写）
3. 图片格式应为 PNG

### 问题：Chart.js 报错

确保依赖已正确安装：
```bash
npm install chart.js --legacy-peer-deps
```

## 开发建议

1. **添加新内容**：编辑 `src/app/page.tsx`
2. **修改样式**：编辑 `src/app/page.css`
3. **更新图表数据**：修改 `page.tsx` 中的 `peopleData` 和 `costData` 数组
4. **添加新页面**：在 `src/app/` 下创建新目录和 `page.tsx`

## 部署

### Vercel 部署（推荐）

1. 将项目推送到 Git 仓库
2. 在 [Vercel](https://vercel.com) 导入项目
3. 自动检测 Next.js 配置并部署

### 其他平台

项目支持任何支持 Node.js 的平台：
- Netlify
- AWS Amplify
- Cloudflare Pages
- 自建服务器（需要 Node.js 环境）

## 许可证

© 2025 出门问问 (Mobvoi). All Rights Reserved.

## 联系方式

- 公司官网：[https://www.mobvoi.com](https://www.mobvoi.com)
- TicNote Pods 众筹：[Kickstarter](https://www.kickstarter.com/projects/mobvoi/ticnote-pods-worlds-smartest-4g-ai-note-taking-earbuds)

---

**实战复盘：组织 AI 化探索**  
演讲者：Mobvoi Team  
时间：2025 年
