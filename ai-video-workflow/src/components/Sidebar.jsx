import React, { useState } from 'react'
import { Handle, Position } from 'reactflow'

export default function Sidebar({ onOpenApiModal, hasApiKey }) {
  const [isDragging, setIsDragging] = useState(false)

  const onDragStart = (event, nodeType) => {
    const dataTransfer = event.dataTransfer
    if (dataTransfer) {
      dataTransfer.setData('application/reactflow', nodeType)
      dataTransfer.effectAllowed = 'move'
    }
    setIsDragging(true)
  }

  const onDragEnd = () => {
    setIsDragging(false)
  }

  const nodeItems = [
    {
      type: 'textToImage',
      label: '文生图',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      description: '输入文本提示词生成图片',
      color: 'from-accent-purple to-accent-pink',
    },
    {
      type: 'imageToVideo',
      label: '图生视频',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      ),
      description: '将图片转换为视频',
      color: 'from-accent-cyan to-accent-blue',
    },
  ]

  return (
    <div className="w-72 bg-dark-800 border-r border-dark-600 flex flex-col h-full">
      {/* 头部 */}
      <div className="p-5 border-b border-dark-600">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-purple to-accent-pink flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <h1 className="text-lg font-bold">AI Video Workflow</h1>
            <p className="text-xs text-gray-500">辉哥专属工作台</p>
          </div>
        </div>
      </div>

      {/* API状态 */}
      <div className="px-4 py-3 border-b border-dark-600">
        <button
          onClick={onOpenApiModal}
          className={`w-full p-3 rounded-lg flex items-center gap-3 transition-all ${
            hasApiKey 
              ? 'bg-green-500/10 border border-green-500/30 hover:bg-green-500/20' 
              : 'bg-red-500/10 border border-red-500/30 hover:bg-red-500/20'
          }`}
        >
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
            hasApiKey ? 'bg-green-500/20' : 'bg-red-500/20'
          }`}>
            {hasApiKey ? (
              <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            )}
          </div>
          <div className="text-left">
            <p className={`text-sm font-medium ${hasApiKey ? 'text-green-400' : 'text-red-400'}`}>
              {hasApiKey ? 'API 已配置' : '请配置 API'}
            </p>
            <p className="text-xs text-gray-500">点击设置即梦SessionId</p>
          </div>
        </button>
      </div>

      {/* 节点列表 */}
      <div className="flex-1 overflow-y-auto p-4">
        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
          拖拽添加节点
        </h2>
        <div className="space-y-3">
          {nodeItems.map((item) => (
            <div
              key={item.type}
              draggable
              onDragStart={(e) => onDragStart(e, item.type)}
              onDragEnd={onDragEnd}
              className={`p-4 rounded-xl bg-dark-700 border border-dark-600 cursor-grab active:cursor-grabbing transition-all hover:border-dark-500 hover:shadow-lg ${
                isDragging ? 'opacity-50 scale-95' : ''
              }`}
              style={{
                background: `linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(236, 72, 153, 0.1))`,
                borderColor: 'rgba(139, 92, 246, 0.3)',
              }}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center text-white`}>
                  {item.icon}
                </div>
                <span className="font-medium">{item.label}</span>
              </div>
              <p className="text-xs text-gray-500">{item.description}</p>
            </div>
          ))}
        </div>

        {/* 使用说明 */}
        <div className="mt-6 p-4 rounded-xl bg-dark-700/50 border border-dark-600">
          <h3 className="text-sm font-medium mb-3 flex items-center gap-2">
            <svg className="w-4 h-4 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            使用说明
          </h3>
          <ul className="text-xs text-gray-400 space-y-2">
            <li className="flex items-start gap-2">
              <span className="text-accent-purple">1.</span>
              从左侧拖拽节点到画布
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent-purple">2.</span>
              填写节点参数并点击生成
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent-purple">3.</span>
              拖拽节点边缘连接线
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent-purple">4.</span>
              成品将自动传递到下一节点
            </li>
          </ul>
        </div>
      </div>

      {/* 底部 */}
      <div className="p-4 border-t border-dark-600">
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>Powered by 即梦AI</span>
          <span>V1.0.0</span>
        </div>
      </div>
    </div>
  )
}
