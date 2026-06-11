# UrlForge - 产品设计文档

## 产品定位

**一句话**: URL 编码/解码工具，支持 URL 解析

UrlForge 是一个在线 URL 编码/解码工具，帮助开发者：
- URL 编码/解码
- URL 结构解析
- 查询参数解析
- 实时预览结果

## 目标用户

1. 前端开发者（URL 参数处理）
2. 后端开发者（API 请求调试）
3. 测试工程师（Web 测试）

## 核心功能（≤5）

| # | 功能 | 描述 | 参考来源 |
|---|------|------|----------|
| 1 | URL 编码 | URL 字符串编码 | encodeURIComponent |
| 2 | URL 解码 | URL 字符串解码 | decodeURIComponent |
| 3 | URL 解析 | 解析 URL 结构 | URL API |
| 4 | 参数解析 | 解析查询参数 | URLSearchParams |
| 5 | 实时预览 | 输入即转换 | 自研 |

## 页面结构

1. **输入区** — URL 输入框
2. **输出区** — 编码/解码结果
3. **解析面板** — URL 结构解析

## UI 设计方向

- **主题**: 深色为主，支持浅色切换
- **配色**: 蓝色系 (#3B82F6) + 紫色点缀 (#8B5CF6)
- **布局**: 左右分栏（输入 | 输出）
- **参考**: VS Code 的代码编辑器风格
- **动效**: 实时更新时平滑过渡

## 技术架构

```
UrlForge/
├── src/
│   ├── components/
│   │   ├── UrlInput.tsx         # URL 输入区
│   │   ├── OutputView.tsx       # 输出区
│   │   ├── UrlParser.tsx        # URL 解析面板
│   │   ├── Toolbar.tsx          # 工具栏
│   │   ├── Header.tsx           # 页头
│   │   └── ThemeToggle.tsx      # 主题切换
│   ├── lib/
│   │   ├── encoder.ts           # 编码逻辑
│   │   └── parser.ts            # URL 解析逻辑
│   ├── hooks/
│   │   └── useTheme.ts          # 主题 hook
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── package.json
├── vite.config.ts
└── tailwind.config.js
```

## 竞品对比表

| 特性 | UrlForge (我们) | urlencoder.org | VSCode 扩展 |
|------|-----------------|----------------|-------------|
| 双向转换 | ✅ | ✅ | ✅ |
| URL 解析 | ✅ | ❌ | 部分 |
| 参数解析 | ✅ | ❌ | ❌ |
| 实时预览 | ✅ | 部分 | ✅ |
| 深浅色 | ✅ | ❌ | ✅ |
| 中文支持 | ✅ | ❌ | 部分 |
| 纯前端 | ✅ | ✅ | ❌ |
