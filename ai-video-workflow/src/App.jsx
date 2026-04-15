import React, { useState, useCallback, useEffect } from 'react'
import Canvas from './components/Canvas'
import Sidebar from './components/Sidebar'
import ApiKeyModal from './components/ApiKeyModal'

function App() {
  const [sessionId, setSessionId] = useState('')
  const [showApiModal, setShowApiModal] = useState(false)
  const [nodes, setNodes] = useState([])
  const [edges, setEdges] = useState([])

  // 从localStorage读取sessionId
  useEffect(() => {
    const savedSessionId = localStorage.getItem('jimeng_session_id')
    if (savedSessionId) {
      setSessionId(savedSessionId)
    } else {
      setShowApiModal(true)
    }
  }, [])

  const handleSaveSessionId = useCallback((newSessionId) => {
    localStorage.setItem('jimeng_session_id', newSessionId)
    setSessionId(newSessionId)
    setShowApiModal(false)
  }, [])

  const handleNodesChange = useCallback((newNodes) => {
    setNodes(newNodes)
  }, [])

  const handleEdgesChange = useCallback((newEdges) => {
    setEdges(newEdges)
  }, [])

  return (
    <div className="w-full h-screen flex bg-dark-900">
      {/* 侧边栏 */}
      <Sidebar 
        onOpenApiModal={() => setShowApiModal(true)} 
        hasApiKey={!!sessionId}
      />
      
      {/* 主画布区域 */}
      <div className="flex-1 relative">
        <Canvas 
          nodes={nodes}
          edges={edges}
          onNodesChange={handleNodesChange}
          onEdgesChange={handleEdgesChange}
        />
        
        {/* API密钥设置按钮 */}
        <button
          onClick={() => setShowApiModal(true)}
          className="absolute bottom-6 right-6 bg-accent-purple hover:bg-accent-purple/80 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-all shadow-lg hover:shadow-accent-purple/30"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
          </svg>
          API设置
        </button>
        
        {/* 状态栏 */}
        <div className="absolute bottom-6 left-6 bg-dark-800/90 backdrop-blur-sm px-4 py-2 rounded-lg text-sm text-gray-400 flex items-center gap-4">
          <span className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${sessionId ? 'bg-green-500' : 'bg-red-500'}`}></span>
            {sessionId ? 'API已配置' : '未配置API'}
          </span>
          <span>节点: {nodes.length}</span>
          <span>连接: {edges.length}</span>
        </div>
      </div>

      {/* API密钥设置弹窗 */}
      {showApiModal && (
        <ApiKeyModal
          initialValue={sessionId}
          onSave={handleSaveSessionId}
          onClose={() => setShowApiModal(false)}
        />
      )}
    </div>
  )
}

export default App
