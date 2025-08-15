<template>
  <div class="demo-container">
    <div class="demo-header">
      <h1>思维导图预览演示</h1>
      <div class="demo-controls">
        <button @click="randomizeColors" class="demo-btn">随机颜色</button>
        <button @click="loadMoreData" class="demo-btn">加载更多数据</button>
        <button @click="resetData" class="demo-btn">重置数据</button>
      </div>
    </div>
    
    <div class="demo-content">
      <MindMapPreview
        ref="mindmapRef"
        :data="mindmapData"
        :config="mindmapConfig"
        :async-load="asyncLoadChildren"
        :show-controls="true"
        @node-click="handleNodeClick"
        @node-expand="handleNodeExpand"
        @node-collapse="handleNodeCollapse"
      />
    </div>
    
    <div class="demo-info">
      <h3>使用说明：</h3>
      <ul>
        <li>点击节点右侧的 + 展开子节点</li>
        <li>点击 - 折叠子节点</li>
        <li>拖拽背景可以移动整个视图</li>
        <li>滚轮可以缩放视图</li>
        <li>某些节点支持异步加载子节点</li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import * as d3 from 'd3'
import MindMapPreview from '@/components/MindMapPreview.vue'

const mindmapRef = ref()

const mindmapData = ref({
  id: 'root',
  label: 'Vue3 思维导图',
  isExpanded: true,
  backgroundColor: '#1976d2',
  textColor: '#ffffff',
  children: [
    {
      id: '1',
      label: 'Composition API',
      isExpanded: false,
      backgroundColor: '#42a5f5',
      textColor: '#ffffff',
      children: [
        {
          id: '1-1',
          label: 'ref()',
          backgroundColor: '#90caf9',
          textColor: '#000000'
        },
        {
          id: '1-2',
          label: 'reactive()',
          backgroundColor: '#90caf9',
          textColor: '#000000'
        },
        {
          id: '1-3',
          label: 'computed()',
          backgroundColor: '#90caf9',
          textColor: '#000000'
        },
        {
          id: '1-4',
          label: 'watch()',
          backgroundColor: '#90caf9',
          textColor: '#000000'
        }
      ]
    },
    {
      id: '2',
      label: '组件系统',
      isExpanded: false,
      backgroundColor: '#66bb6a',
      textColor: '#ffffff',
      children: [
        {
          id: '2-1',
          label: '单文件组件',
          backgroundColor: '#a5d6a7',
          textColor: '#000000'
        },
        {
          id: '2-2',
          label: 'Props',
          backgroundColor: '#a5d6a7',
          textColor: '#000000'
        },
        {
          id: '2-3',
          label: 'Emits',
          backgroundColor: '#a5d6a7',
          textColor: '#000000'
        }
      ]
    },
    {
      id: '3',
      label: '异步数据',
      isExpanded: false,
      backgroundColor: '#ffa726',
      textColor: '#ffffff',
      // 这个节点将通过异步加载子节点
    },
    {
      id: '4',
      label: '路由系统',
      isExpanded: false,
      backgroundColor: '#ab47bc',
      textColor: '#ffffff',
      children: [
        {
          id: '4-1',
          label: 'Vue Router 4',
          backgroundColor: '#ce93d8',
          textColor: '#000000'
        }
      ]
    }
  ]
})

const mindmapConfig = reactive({
  nodeWidth: 140,
  nodeHeight: 45,
  nodeSpacingX: 200,
  nodeSpacingY: 70,
  duration: 600
})

const asyncLoadChildren = async (node) => {
  // 模拟异步加载
  return new Promise((resolve) => {
    setTimeout(() => {
      if (node.id === '3') {
        resolve([
          {
            id: '3-1',
            label: 'useAsyncData()',
            backgroundColor: '#ffcc80',
            textColor: '#000000'
          },
          {
            id: '3-2',
            label: 'Suspense',
            backgroundColor: '#ffcc80',
            textColor: '#000000'
          },
          {
            id: '3-3',
            label: '异步组件',
            backgroundColor: '#ffcc80',
            textColor: '#000000'
          }
        ])
      } else {
        resolve([])
      }
    }, 1000)
  })
}

const handleNodeClick = (node) => {
  console.log('节点点击:', node)
}

const handleNodeExpand = (node) => {
  console.log('节点展开:', node)
}

const handleNodeCollapse = (node) => {
  console.log('节点折叠:', node)
}

const randomizeColors = () => {
  const colors = [
    { bg: '#e3f2fd', text: '#000000' },
    { bg: '#f3e5f5', text: '#000000' },
    { bg: '#e8f5e8', text: '#000000' },
    { bg: '#fff3e0', text: '#000000' },
    { bg: '#fce4ec', text: '#000000' },
    { bg: '#1976d2', text: '#ffffff' },
    { bg: '#7b1fa2', text: '#ffffff' },
    { bg: '#388e3c', text: '#ffffff' },
    { bg: '#f57c00', text: '#ffffff' },
    { bg: '#d32f2f', text: '#ffffff' }
  ]
  
  const updateNodeColors = (node) => {
    const randomColor = colors[Math.floor(Math.random() * colors.length)]
    node.backgroundColor = randomColor.bg
    node.textColor = randomColor.text
    
    if (node.children) {
      node.children.forEach(updateNodeColors)
    }
  }
  
  updateNodeColors(mindmapData.value)
}

const loadMoreData = () => {
  // 添加更多示例数据
  const newNodes = [
    {
      id: '5',
      label: '状态管理',
      isExpanded: false,
      backgroundColor: '#ef5350',
      textColor: '#ffffff',
      children: [
        {
          id: '5-1',
          label: 'Pinia',
          backgroundColor: '#ef9a9a',
          textColor: '#000000'
        },
        {
          id: '5-2',
          label: 'Vuex',
          backgroundColor: '#ef9a9a',
          textColor: '#000000'
        }
      ]
    }
  ]
  
  mindmapData.value.children.push(...newNodes)
}

const resetData = () => {
  // 重置为初始数据
  mindmapData.value = {
    id: 'root',
    label: 'Vue3 思维导图',
    isExpanded: true,
    backgroundColor: '#1976d2',
    textColor: '#ffffff',
    children: [
      {
        id: '1',
        label: 'Composition API',
        isExpanded: false,
        backgroundColor: '#42a5f5',
        textColor: '#ffffff',
        children: [
          {
            id: '1-1',
            label: 'ref()',
            backgroundColor: '#90caf9',
            textColor: '#000000'
          },
          {
            id: '1-2',
            label: 'reactive()',
            backgroundColor: '#90caf9',
            textColor: '#000000'
          },
          {
            id: '1-3',
            label: 'computed()',
            backgroundColor: '#90caf9',
            textColor: '#000000'
          },
          {
            id: '1-4',
            label: 'watch()',
            backgroundColor: '#90caf9',
            textColor: '#000000'
          }
        ]
      },
      {
        id: '2',
        label: '组件系统',
        isExpanded: false,
        backgroundColor: '#66bb6a',
        textColor: '#ffffff',
        children: [
          {
            id: '2-1',
            label: '单文件组件',
            backgroundColor: '#a5d6a7',
            textColor: '#000000'
          },
          {
            id: '2-2',
            label: 'Props',
            backgroundColor: '#a5d6a7',
            textColor: '#000000'
          },
          {
            id: '2-3',
            label: 'Emits',
            backgroundColor: '#a5d6a7',
            textColor: '#000000'
          }
        ]
      },
      {
        id: '3',
        label: '异步数据',
        isExpanded: false,
        backgroundColor: '#ffa726',
        textColor: '#ffffff'
      },
      {
        id: '4',
        label: '路由系统',
        isExpanded: false,
        backgroundColor: '#ab47bc',
        textColor: '#ffffff',
        children: [
          {
            id: '4-1',
            label: 'Vue Router 4',
            backgroundColor: '#ce93d8',
            textColor: '#000000'
          }
        ]
      }
    ]
  }
}
</script>

<style scoped>
.demo-container {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f8f9fa;
}

.demo-header {
  padding: 20px;
  background: white;
  border-bottom: 1px solid #e0e0e0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.demo-header h1 {
  margin: 0;
  color: #333;
  font-size: 24px;
}

.demo-controls {
  display: flex;
  gap: 10px;
}

.demo-btn {
  padding: 8px 16px;
  background: #1976d2;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.2s;
}

.demo-btn:hover {
  background: #1565c0;
}

.demo-content {
  flex: 1;
  padding: 20px;
}

.demo-info {
  padding: 20px;
  background: white;
  border-top: 1px solid #e0e0e0;
}

.demo-info h3 {
  margin: 0 0 10px 0;
  color: #333;
}

.demo-info ul {
  margin: 0;
  padding-left: 20px;
}

.demo-info li {
  margin: 5px 0;
  color: #666;
}
</style>