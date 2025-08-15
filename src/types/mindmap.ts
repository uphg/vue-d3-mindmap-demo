export interface MindMapNodeData {
  id: string
  label: string
  children?: MindMapNodeData[]
  _children?: MindMapNodeData[] // 用于存储折叠的子节点
  backgroundColor?: string
  textColor?: string
  isExpanded?: boolean
  isLoading?: boolean
  level?: number
  x?: number
  y?: number
}

export interface MindMapConfig {
  nodeWidth: number
  nodeHeight: number
  nodeSpacingX: number
  nodeSpacingY: number
  duration: number
  backgroundColor?: string
  textColor?: string
}

export interface AsyncLoadFunction {
  (node: MindMapNodeData): Promise<MindMapNodeData[]>
}

export interface NodeClickHandler {
  (node: MindMapNodeData): void
}