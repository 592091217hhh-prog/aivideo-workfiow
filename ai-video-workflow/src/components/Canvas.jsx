import React, { useCallback, useRef } from 'react'
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState,
  ConnectionLineType,
  MarkerType,
} from 'reactflow'
import 'reactflow/dist/style.css'

import TextToImageNode from './nodes/TextToImageNode'
import ImageToVideoNode from './nodes/ImageToVideoNode'

// 注册自定义节点
const nodeTypes = {
  textToImage: TextToImageNode,
  imageToVideo: ImageToVideoNode,
}

const initNodes = [
  {
    id: '1',
    type: 'textToImage',
    position: { x: 100, y: 200 },
    data: { label: 'Text to Image' },
  },
  {
    id: '2',
    type: 'imageToVideo',
    position: { x: 500, y: 200 },
    data: { label: 'Image to Video' },
  },
]

const initEdges = []

export default function Canvas({ nodes: externalNodes, edges: externalEdges, onNodesChange, onEdgesChange }) {
  const [nodes, setNodes, onNodesChangeInternal] = useNodesState(externalNodes.length > 0 ? externalNodes : initNodes)
  const [edges, setEdges, onEdgesChangeInternal] = useEdgesState(externalEdges.length > 0 ? externalEdges : initEdges)
  
  const reactFlowWrapper = useRef(null)
  const [reactFlowInstance, setReactFlowInstance] = React.useState(null)

  // 同步外部节点变化
  React.useEffect(() => {
    if (externalNodes.length > 0) {
      setNodes(externalNodes)
    }
  }, [externalNodes, setNodes])

  React.useEffect(() => {
    if (externalEdges.length > 0) {
      setEdges(externalEdges)
    }
  }, [externalEdges, setEdges])

  const onConnect = useCallback(
    (params) =>
      setEdges((eds) =>
        addEdge(
          {
            ...params,
            type: ConnectionLineType.SmoothStep,
            animated: true,
            style: { stroke: '#8b5cf6', strokeWidth: 2 },
            markerEnd: {
              type: MarkerType.ArrowClosed,
              color: '#8b5cf6',
            },
          },
          eds
        )
      ),
    [setEdges]
  )

  const onNodesChange = useCallback(
    (changes) => {
      onNodesChangeInternal(changes)
      // 更新后同步到外部
      setNodes((nds) => {
        onNodesChange(nds)
        return nds
      })
    },
    [onNodesChangeInternal, setNodes, onNodesChange]
  )

  const onEdgesChange = useCallback(
    (changes) => {
      onEdgesChangeInternal(changes)
      // 更新后同步到外部
      setEdges((eds) => {
        onEdgesChange(eds)
        return eds
      })
    },
    [onEdgesChangeInternal, setEdges, onEdgesChange]
  )

  return (
    <div ref={reactFlowWrapper} className="w-full h-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onInit={setReactFlowInstance}
        nodeTypes={nodeTypes}
        fitView
        snapToGrid
        snapGrid={[16, 16]}
        defaultEdgeOptions={{
          type: ConnectionLineType.SmoothStep,
          animated: true,
          style: { stroke: '#8b5cf6', strokeWidth: 2 },
          markerEnd: {
            type: MarkerType.ArrowClosed,
            color: '#8b5cf6',
          },
        }}
      >
        <Background color="#404040" gap={16} size={1} />
        <Controls 
          className="bg-dark-800 border border-dark-600 rounded-lg [&>button]:bg-dark-700 [&>button]:border-dark-600 [&>button:hover]:bg-dark-600"
          showInteractive={true}
        />
        <MiniMap
          className="bg-dark-800 border border-dark-600 rounded-lg"
          nodeColor={(node) => {
            switch (node.type) {
              case 'textToImage':
                return '#8b5cf6'
              case 'imageToVideo':
                return '#06b6d4'
              default:
                return '#525252'
            }
          }}
          maskColor="rgba(0, 0, 0, 0.8)"
          style={{ background: '#1a1a1a' }}
        />
      </ReactFlow>
    </div>
  )
}
