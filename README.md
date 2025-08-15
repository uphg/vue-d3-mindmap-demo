# Vue3 + D3.js 思维导图组件

一个基于 Vue3 Composition API 和 D3.js 的现代化思维导图预览组件。

## 功能特性

- ✅ **节点展开/折叠**：支持节点层级的展开和折叠
- ✅ **异步动态加载**：支持异步加载子节点数据
- ✅ **无缝连接布局**：节点、展开/折叠按钮和连接线之间无间隙
- ✅ **自定义样式**：支持自定义节点背景色和字体颜色
- ✅ **响应式设计**：适配不同屏幕尺寸
- ✅ **交互功能**：支持缩放、平移、拖拽等操作

## 快速开始

### 安装依赖

```bash
pnpm install
```

### 启动开发服务器

```bash
pnpm run dev
```

### 构建生产版本

```bash
pnpm run build
```

## 使用方法

### 基本使用

```vue
<template>
  <MindMapPreview
    :data="mindmapData"
    :config="mindmapConfig"
    :async-load="asyncLoadFunction"
    :show-controls="true"
  />
</template>

<script setup>
import MindMapPreview from '@/components/MindMapPreview.vue'

const mindmapData = {
  id: 'root',
  label: '根节点',
  isExpanded: true,
  backgroundColor: '#1976d2',
  textColor: '#ffffff',
  children: [
    {
      id: '1',
      label: '子节点1',
      backgroundColor: '#42a5f5',
      textColor: '#ffffff'
    }
  ]
}

const mindmapConfig = {
  nodeWidth: 140,
  nodeHeight: 45,
  nodeSpacingX: 200,
  nodeSpacingY: 70,
  duration: 600
}

const asyncLoadFunction = async (node) => {
  // 返回子节点数据
  return [
    { id: 'new-1', label: '动态加载的节点' }
  ]
}
</script>
```

### 组件属性

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|---------|------|
| `data` | `MindMapNodeData` | - | 思维导图数据（必填） |
| `config` | `MindMapConfig` | `{}` | 配置选项 |
| `asyncLoad` | `Function` | `null` | 异步加载子节点的函数 |
| `showControls` | `boolean` | `true` | 是否显示控制按钮 |

### 配置选项

```typescript
interface MindMapConfig {
  nodeWidth: number      // 节点宽度
  nodeHeight: number     // 节点高度
  nodeSpacingX: number   // 水平间距
  nodeSpacingY: number   // 垂直间距
  duration: number       // 动画持续时间(ms)
  backgroundColor?: string // 默认背景色
  textColor?: string     // 默认文字颜色
}
```

### 数据格式

```typescript
interface MindMapNodeData {
  id: string            // 唯一标识
  label: string         // 显示文本
  children?: MindMapNodeData[]  // 子节点
  backgroundColor?: string      // 背景色
  textColor?: string            // 文字颜色
  isExpanded?: boolean          // 是否展开
}
```

### 组件方法

通过 `ref` 获取组件实例后，可以使用以下方法：

```vue
<template>
  <MindMapPreview ref="mindmapRef" ... />
</template>

<script setup>
const mindmapRef = ref()

// 更新节点颜色
mindmapRef.value.updateNodeColor('node-id', '#ff0000', '#ffffff')

// 聚焦到指定节点
mindmapRef.value.focusNode('node-id')

// 展开所有节点
mindmapRef.value.expandAll()

// 折叠所有节点
mindmapRef.value.collapseAll()

// 重置视图
mindmapRef.value.resetView()
</script>
```

### 事件监听

```vue
<MindMapPreview
  @node-click="handleNodeClick"
  @node-expand="handleNodeExpand"
  @node-collapse="handleNodeCollapse"
/>
```

## 项目结构

```
src/
├── components/
│   └── MindMapPreview.vue      # 思维导图主组件
├── composables/
│   └── useMindMap.ts          # 思维导图逻辑封装
├── types/
│   └── mindmap.ts             # 类型定义
├── views/
│   ├── HomeView.vue           # 首页
│   ├── MindMapDemo.vue        # 演示页面
│   └── AboutView.vue
└── ...
```

## 开发说明

### 技术栈

- **Vue 3**: Composition API
- **D3.js**: 7.9.0
- **TypeScript**: 类型支持
- **Vite**: 构建工具
- **pnpm**: 包管理器

### 核心特性

1. **响应式数据绑定**: 使用 Vue3 的响应式系统
2. **组件化设计**: 高度可复用的组件
3. **性能优化**: 使用虚拟滚动和按需渲染
4. **可扩展性**: 支持插件式扩展功能

## 示例数据

项目提供了丰富的示例数据，包括：
- Vue3 相关知识点思维导图
- 异步加载演示
- 颜色自定义演示
- 交互功能演示

## 浏览器支持

- Chrome (最新版)
- Firefox (最新版)
- Safari (最新版)
- Edge (最新版)

## 许可证

MIT License