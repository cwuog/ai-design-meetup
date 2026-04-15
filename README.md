# React + Tailwind v3 项目模板

## 项目简介

这是一个现代化的 React 项目模板，使用最新的技术栈构建。

- **类型**：复杂项目
- **技术栈**：React 19 + TypeScript 5 + Tailwind CSS v4 + Vite 5
- **用途**：需要组件化开发、状态管理的现代 Web 应用

## 特性

- ✅ React 19 最新版本
- ✅ Tailwind CSS v4（使用 `@tailwindcss/vite` 插件）
- ✅ lucide-react 图标库（AI 推荐使用）
- ✅ shadcn/ui 工具库（@radix-ui/react-slot, clsx, class-variance-authority, tailwind-merge）
- ✅ Vite 配置预置（host + allowedHosts）
- ✅ HMR Bridge 已集成
- ✅ TypeScript 严格模式
- ✅ 示例组件使用 Tailwind 样式

## 快速开始

### 安装依赖

```bash
npm install
# 或
pnpm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 项目结构

```text
react-tailwind-v3/
├── src/
│   ├── components/        # React 组件
│   │   └── ui/            # UI 组件（shadcn/ui）
│   ├── lib/               # 工具函数
│   ├── App.tsx            # 主应用组件
│   ├── main.tsx           # 应用入口
│   ├── index.css          # 全局样式
│   └── hmr-bridge.ts      # HMR Bridge
├── index.html             # HTML 入口
├── vite.config.ts         # Vite 配置
├── tsconfig.json          # TypeScript 配置
└── package.json           # 项目依赖
```

## 技术栈说明

### React 19

最新版本的 React，提供更好的性能和开发体验。

### Tailwind CSS v4

使用 `@tailwindcss/vite` 插件，无需 autoprefixer，配置更简单，性能更优。

### lucide-react

现代化的图标库，提供丰富的图标组件，适合 AI 推荐使用。

### shadcn/ui 工具库

包含以下工具：

- `@radix-ui/react-slot` - 插槽组件
- `clsx` - 条件类名工具
- `class-variance-authority` - 变体管理
- `tailwind-merge` - Tailwind 类名合并

## 开发说明

### Vite 配置

项目已预配置 `host: true` 和 `allowedHosts: true`，支持远程访问和 HMR。

### HMR Bridge

已集成 HMR Bridge，支持热模块替换，提升开发体验。

### TypeScript

项目使用 TypeScript 严格模式，确保类型安全。

## 相关文档

更多关于模板系统的信息，请参考：

- [模板系统文档](../../../docs/TEMPLATE_SYSTEM.md)
- [项目创建规则](../../knowledge/create-project-rules.md)
