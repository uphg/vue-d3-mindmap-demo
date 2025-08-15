import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue'
import * as d3 from 'd3'
import type { MindMapNodeData, MindMapConfig, AsyncLoadFunction } from '@/types/mindmap'

const defaultConfig: MindMapConfig = {
  nodeWidth: 120,
  nodeHeight: 40,
  nodeSpacingX: 180,
  nodeSpacingY: 60,
  duration: 750,
  backgroundColor: '#ffffff',
  textColor: '#333333'
}

export function useMindMap(containerRef, data, config = {}, asyncLoadFunction?: AsyncLoadFunction) {
  const svg = ref<SVGSVGElement | null>(null)
  const g = ref<SVGGElement | null>(null)
  const zoomBehavior = ref<any>(null)
  
  const mergedConfig = { ...defaultConfig, ...config }
  
  const initializeSvg = () => {
    if (!containerRef.value) return
    
    // 清除现有内容
    d3.select(containerRef.value).selectAll('*').remove()
    
    const width = containerRef.value.clientWidth || 800
    const height = containerRef.value.clientHeight || 600
    
    svg.value = d3.select(containerRef.value)
      .append('svg')
      .attr('width', width)
      .attr('height', height)
      .attr('viewBox', [0, 0, width, height])
      .node() as SVGSVGElement
    
    // 添加缩放功能
    zoomBehavior.value = d3.zoom()
      .scaleExtent([0.1, 3])
      .on('zoom', (event) => {
        if (g.value) {
          d3.select(g.value).attr('transform', event.transform)
        }
      })
    
    d3.select(svg.value).call(zoomBehavior.value)
    
    g.value = d3.select(svg.value)
      .append('g')
      .attr('transform', 'translate(50,50)')
      .node() as SVGGElement
  }
  
  const render = async (rootData: MindMapNodeData) => {
    if (!g.value) return
    
    const root = d3.hierarchy(rootData, (d: any) => {
      return d.isExpanded ? d.children : null
    })
    
    const treeLayout = d3.tree()
      .nodeSize([mergedConfig.nodeSpacingY, mergedConfig.nodeSpacingX])
      .separation((a, b) => (a.parent === b.parent ? 1 : 2))
    
    treeLayout(root)
    
    // 清除现有内容
    d3.select(g.value).selectAll('.node-group').remove()
    d3.select(g.value).selectAll('.link').remove()
    
    // 绘制连接线
    const links = d3.select(g.value)
      .selectAll('.link')
      .data(root.links())
      .enter()
      .append('path')
      .attr('class', 'link')
      .attr('fill', 'none')
      .attr('stroke', '#999')
      .attr('stroke-width', 2)
      .attr('d', d3.linkHorizontal()
        .x((d: any) => d.y)
        .y((d: any) => d.x)
      )
    
    // 创建节点组
    const nodes = d3.select(g.value)
      .selectAll('.node-group')
      .data(root.descendants())
      .enter()
      .append('g')
      .attr('class', 'node-group')
      .attr('transform', (d: any) => `translate(${d.y},${d.x})`)
    
    // 绘制节点背景
    nodes.append('rect')
      .attr('class', 'node-rect')
      .attr('width', mergedConfig.nodeWidth)
      .attr('height', mergedConfig.nodeHeight)
      .attr('x', -mergedConfig.nodeWidth / 2)
      .attr('y', -mergedConfig.nodeHeight / 2)
      .attr('rx', 6)
      .attr('ry', 6)
      .attr('fill', (d: any) => d.data.backgroundColor || '#e3f2fd')
      .attr('stroke', '#1976d2')
      .attr('stroke-width', 1)
    
    // 绘制节点文本
    nodes.append('text')
      .attr('class', 'node-text')
      .attr('text-anchor', 'middle')
      .attr('dy', '0.35em')
      .attr('fill', (d: any) => d.data.textColor || mergedConfig.textColor)
      .style('font-size', '12px')
      .style('font-family', 'Arial, sans-serif')
      .text((d: any) => d.data.label)
    
    // 绘制展开/折叠按钮
    const hasChildren = (d: any) => {
      return (d.data.children && d.data.children.length > 0) || 
             (d.data._children && d.data._children.length > 0) ||
             (d.data.isLoading)
    }
    
    const buttonGroups = nodes.filter(hasChildren)
      .append('g')
      .attr('class', 'toggle-button')
      .attr('transform', `translate(${mergedConfig.nodeWidth / 2 + 10}, 0)`)
      .style('cursor', 'pointer')
      .on('click', async (event, d: any) => {
        event.stopPropagation()
        
        if (d.data.isExpanded) {
          // 折叠节点
          d.data._children = d.data.children
          d.data.children = undefined
          d.data.isExpanded = false
        } else if (d.data.children && d.data.children.length > 0) {
          // 展开已有子节点
          d.data.isExpanded = true
        } else if (d.data._children && d.data._children.length > 0) {
          // 恢复折叠的子节点
          d.data.children = d.data._children
          d.data._children = undefined
          d.data.isExpanded = true
        } else if (asyncLoadFunction && !d.data.isLoading) {
          // 异步加载子节点
          d.data.isLoading = true
          try {
            const children = await asyncLoadFunction(d.data)
            d.data.children = children
            d.data.isExpanded = true
            d.data.isLoading = false
          } catch (error) {
            console.error('Failed to load children:', error)
            d.data.isLoading = false
          }
        }
        
        await nextTick()
        await render(rootData)
      })
    
    // 绘制按钮背景
    buttonGroups.append('circle')
      .attr('r', 8)
      .attr('fill', '#fff')
      .attr('stroke', '#1976d2')
      .attr('stroke-width', 1)
    
    // 绘制按钮图标
    buttonGroups.append('text')
      .attr('text-anchor', 'middle')
      .attr('dy', '0.35em')
      .attr('fill', '#1976d2')
      .style('font-size', '12px')
      .style('font-weight', 'bold')
      .text((d: any) => {
        if (d.data.isLoading) return '⋯'
        return d.data.isExpanded ? '−' : '+'
      })
    
    // 设置节点点击事件
    nodes.style('cursor', 'pointer')
      .on('click', (event, d: any) => {
        event.stopPropagation()
        // 这里可以添加点击节点的事件处理
      })
  }
  
  const updateNode = (nodeId: string, updates: Partial<MindMapNodeData>) => {
    const updateNodeRecursive = (node: MindMapNodeData): boolean => {
      if (node.id === nodeId) {
        Object.assign(node, updates)
        return true
      }
      
      if (node.children) {
        for (const child of node.children) {
          if (updateNodeRecursive(child)) return true
        }
      }
      
      if (node._children) {
        for (const child of node._children) {
          if (updateNodeRecursive(child)) return true
        }
      }
      
      return false
    }
    
    if (data.value && updateNodeRecursive(data.value)) {
      render(data.value)
    }
  }
  
  const centerOnNode = (nodeId: string) => {
    if (!svg.value || !zoomBehavior.value) return
    
    const findNode = (node: MindMapNodeData): any => {
      if (node.id === nodeId) {
        return { x: node.x || 0, y: node.y || 0 }
      }
      
      if (node.children) {
        for (const child of node.children) {
          const found = findNode(child)
          if (found) return found
        }
      }
      
      return null
    }
    
    const nodePos = data.value ? findNode(data.value) : null
    if (nodePos) {
      const transform = d3.zoomIdentity
        .translate(50, 50)
        .translate(-nodePos.y, -nodePos.x)
      
      d3.select(svg.value)
        .transition()
        .duration(750)
        .call(zoomBehavior.value.transform, transform)
    }
  }
  
  onMounted(() => {
    initializeSvg()
    
    if (data.value) {
      render(data.value)
    }
  })
  
  onUnmounted(() => {
    if (svg.value) {
      d3.select(svg.value).remove()
    }
  })
  
  watch(data, async (newData) => {
    if (newData && g.value) {
      await nextTick()
      render(newData)
    }
  }, { deep: true })
  
  return {
    svg,
    render,
    updateNode,
    centerOnNode
  }
}