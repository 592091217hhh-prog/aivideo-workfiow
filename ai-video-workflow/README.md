# AI Video Workflow - 辉哥专属

一个类似 ComfyUI 的节点式 AI 工作流网页，基于 React Flow 构建，支持即梦AI 的文生图和图生视频功能。

![Preview](https://img.shields.io/badge/React-18-blue) ![Preview](https://img.shields.io/badge/ReactFlow-11-purple) ![Preview](https://img.shields.io/badge/TailwindCSS-3-cyan)

## 功能特性

- 🎨 **无限画布** - 基于 React Flow，支持拖拽、缩放、平移
- 🔗 **节点系统** - 文生图节点、图生视频节点
- 🔌 **节点连接** - 支持节点之间的数据传递
- 🔒 **API 保护** - 通过 Vercel Serverless Functions 代理 API 请求，保护 SessionId 安全
- 🎯 **即梦AI** - 支持即梦AI 的文生图和图生视频功能

## 项目结构

```
ai-video-workflow/
├── src/
│   ├── components/
│   │   ├── Canvas.jsx              # 无限画布
│   │   ├── nodes/
│   │   │   ├── TextToImageNode.jsx # 文生图节点
│   │   │   └── ImageToVideoNode.jsx# 图生视频节点
│   │   ├── Sidebar.jsx             # 侧边栏
│   │   └── ApiKeyModal.jsx         # API密钥设置弹窗
│   ├── hooks/
│   │   └── useJimengApi.js         # 即梦API调用hook
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── api/
│   └── jimeng.js                   # Vercel Serverless Function
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── vercel.json
└── README.md
```

## 快速开始

### 本地开发

1. **克隆项目**
```bash
git clone <your-repo-url>
cd ai-video-workflow
```

2. **安装依赖**
```bash
npm install
```

3. **启动开发服务器**
```bash
npm run dev
```

4. **打开浏览器**
访问 http://localhost:3000

### Vercel 部署

#### 方法一：Vercel CLI 部署

1. **安装 Vercel CLI**
```bash
npm i -g vercel
```

2. **登录 Vercel**
```bash
vercel login
```

3. **部署项目**
```bash
vercel
```

4. **生产环境部署**
```bash
vercel --prod
```

#### 方法二：GitHub 导入

1. 将项目推送到 GitHub 仓库
2. 访问 [vercel.com/new](https://vercel.com/new)
3. 点击 "Import Git Repository"
4. 选择你的仓库
5. 点击 "Deploy"

#### 方法三：一键部署

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/ai-video-workflow)

## 如何获取即梦 SessionId

### 步骤 1：登录即梦AI

访问 [jimeng.jianying.com](https://jimeng.jianying.com) 并使用抖音账号登录

### 步骤 2：打开开发者工具

- **Windows/Linux**: 按 `F12` 或 `Ctrl + Shift + I`
- **Mac**: 按 `Cmd + Option + I`

### 步骤 3：切换到 Network 标签

在开发者工具中，点击 **Network**（网络）标签

### 步骤 4：刷新页面并操作

刷新页面，让页面完全加载

### 步骤 5：查找 SessionId

在 Network 面板中：
1. 点击任意一个请求（通常是 XHR 或 JS 类型的）
2. 查看 **Request Headers** 或 **Cookies**
3. 找到 `sessionid` 或 `session_id` 的值

或者在 **Console** 中执行：
```javascript
document.cookie.split(';').find(c => c.trim().startsWith('sessionid='))?.split('=')[1]
```

### 步骤 6：复制 SessionId

复制找到的 SessionId 值，粘贴到应用的 API 设置弹窗中

## 使用说明

### 基本操作

1. **添加节点**
   - 从左侧边栏拖拽节点到画布
   - 支持文生图和图生视频两种节点

2. **连接节点**
   - 拖拽节点的边缘连接线到另一个节点
   - 图片会自动从文生图节点传递到图生视频节点

3. **配置参数**
   - **文生图**: 输入提示词，选择图片比例和分辨率
   - **图生视频**: 上传图片或从文生图节点接收，选择视频时长

4. **生成内容**
   - 点击节点中的"生成"按钮
   - 等待处理完成（文生图约10-30秒，图生视频约1-5分钟）

5. **导出结果**
   - 点击图片可选择传递给下一个节点
   - 支持下载生成的图片和视频

### 画布操作

- **缩放**: 滚轮缩放 或 使用右下角 Controls
- **平移**: 鼠标拖拽空白区域 或 按住空格拖拽
- **选择**: 点击节点选中，Shift+点击多选
- **删除**: 选中后按 Delete 或 Backspace
- **撤销**: Ctrl+Z

## API 配置

### SessionId 安全存储

- SessionId 存储在浏览器 localStorage 中
- 不会上传到任何第三方服务器
- 仅通过后端代理转发给即梦AI

### 后端代理说明

部署后，所有 API 请求都经过 Vercel Serverless Functions 代理：
- 前端 → Vercel API → 即梦AI
- 这样可以隐藏 SessionId，保护你的账号安全

## 技术栈

- **前端框架**: React 18
- **构建工具**: Vite 5
- **画布库**: React Flow 11
- **样式**: Tailwind CSS 3
- **后端**: Vercel Serverless Functions
- **部署**: Vercel

## 注意事项

1. **SessionId 有效期**: 即梦AI 的 SessionId 可能有过期时间，如遇 API 调用失败，请重新获取
2. **API 限制**: 即梦AI 可能对 API 调用频率有限制，请合理使用
3. **图片格式**: 目前支持常见图片格式（jpg、png、webp）
4. **视频时长**: 图生视频支持 3秒、5秒、10秒 三种时长

## 常见问题

### Q: 部署后无法调用 API？

确保已正确配置 SessionId，并且 SessionId 未过期。

### Q: 图片生成失败？

1. 检查提示词是否包含敏感词
2. 尝试缩短提示词
3. 重新获取 SessionId

### Q: 视频生成时间很长？

正常现象，图生视频需要较长的处理时间（1-5分钟），请耐心等待。

### Q: 如何修改默认节点位置？

在 `Canvas.jsx` 中修改 `initNodes` 的初始坐标。

## License

MIT License - 辉哥专属

---

Made with ❤️ for 辉哥
