# UrlForge - 开源调研报告

> 调研时间: 2026-06-11

## 核心需求

开发者经常需要进行 URL 编码/解码：
- URL 参数编码
- 特殊字符处理
- API 请求调试
- Web 开发测试

## 需求证据

1. **Stack Overflow** — "URL encode decode" 相关问题 50,000+
2. **MDN Web Docs** — encodeURIComponent/decodeURIComponent 是最常查询的 API
3. **在线工具** — URL 编码/解码是最常用的开发者工具之一

## 竞品分析

### 1. urlencoder.org
- **优势**: 简单易用
- **不足**: UI 过时，功能有限

### 2. urlencode.net
- **优势**: 支持多种编码方式
- **不足**: UI 基础，广告多

### 3. VSCode URL 扩展
- **优势**: IDE 集成
- **不足**: 需要安装 VSCode

## 我们的差异化

1. **双向转换** — 编码 ↔ 解码互转
2. **实时预览** — 输入即转换
3. **URL 解析** — 解析 URL 结构
4. **多编码方式** — 支持多种编码标准
5. **深浅色主题** — 现代 UI 设计
6. **中文支持** — 中文界面

## 技术选型

- **框架**: React + TypeScript + Vite
- **UI**: Tailwind CSS
- **URL 编码**: 原生 encodeURIComponent/decodeURIComponent
- **部署**: GitHub Pages
