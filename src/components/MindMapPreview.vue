<template>
  <div class="mindmap-container" ref="containerRef">
    <div class="mindmap-controls" v-if="showControls">
      <button @click="expandAll" class="control-btn">展开全部</button>
      <button @click="collapseAll" class="control-btn">折叠全部</button>
      <button @click="resetView" class="control-btn">重置视图</button>
    </div>
    <div class="mindmap-svg-container" ref="svgContainerRef"></div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch, nextTick } from 'vue'
import { useMindMap } from '@/composables/useMindMap'

const props = defineProps({
  data: {
    type: Object,
    required: true
  },
  config: {
    type: Object,
    default: () => ({})
  },
  asyncLoad: {
    type: Function,
    default: null
  },
  showControls: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['node-click', 'node-expand', 'node-collapse'])

const containerRef = ref(null)
const svgContainerRef = ref(null)

const { render, updateNode, centerOnNode } = useMindMap(
  svgContainerRef,
  ref(props.data),
  props.config,
  props.asyncLoad
)

const expandAll = async () => {
  const expandNode = (node) => {
    if (node._children?.length > 0) {
      node.children = node._children
      node._children = null
    }
    node.isExpanded = true
    if (node.children) {
      node.children.forEach(expandNode)
    }
  }
  
  expandNode(props.data)
  await nextTick()
  render(props.data)
}

const collapseAll = async () => {
  const collapseNode = (node, level = 0) => {
    if (level > 0) {
      node._children = node.children
      node.children = null
      node.isExpanded = false
    }
    if (node._children) {
      node._children.forEach(child => collapseNode(child, level + 1))
    }
  }
  
  collapseNode(props.data, 0)
  await nextTick()
  render(props.data)
}

const resetView = () => {
  if (containerRef.value) {
    const svg = svgContainerRef.value.querySelector('svg')
    if (svg) {
      const g = svg.querySelector('g')
      if (g) {
        d3.select(g).transition().duration(750).attr('transform', 'translate(50,50)')
      }
    }
  }
}

watch(() => props.data, async (newData) => {
  if (newData) {
    await nextTick()
    render(newData)
  }
}, { deep: true })

onMounted(() => {
  if (props.data) {
    render(props.data)
  }
})

// 暴露方法给父组件
const updateNodeColor = (nodeId, backgroundColor, textColor) => {
  updateNode(nodeId, { backgroundColor, textColor })
}

const focusNode = (nodeId) => {
  centerOnNode(nodeId)
}

defineExpose({
  updateNodeColor,
  focusNode,
  expandAll,
  collapseAll,
  resetView
})
</script>

<style scoped>
.mindmap-container {
  width: 100%;
  height: 100%;
  position: relative;
  background: #f5f5f5;
  border-radius: 8px;
  overflow: hidden;
}

.mindmap-controls {
  position: absolute;
  top: 10px;
  left: 10px;
  z-index: 100;
  display: flex;
  gap: 8px;
}

.control-btn {
  padding: 6px 12px;
  background: #fff;
  border: 1px solid #ddd;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
  transition: all 0.2s;
}

.control-btn:hover {
  background: #f0f0f0;
  border-color: #bbb;
}

.mindmap-svg-container {
  width: 100%;
  height: 100%;
}

:deep(.node-rect) {
  cursor: pointer;
  transition: all 0.2s;
}

:deep(.node-rect:hover) {
  stroke-width: 2;
}

:deep(.node-text) {
  pointer-events: none;
  user-select: none;
}

:deep(.link) {
  fill: none;
  stroke: #999;
  stroke-width: 2;
}

:deep(.toggle-button) {
  cursor: pointer;
}

:deep(.toggle-button circle) {
  transition: all 0.2s;
}

:deep(.toggle-button:hover circle) {
  fill: #e3f2fd;
  stroke: #1565c0;
}
</style>