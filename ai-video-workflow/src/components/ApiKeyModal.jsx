import React, { useState } from 'react'

export default function ApiKeyModal({ initialValue, onSave, onClose }) {
  const [sessionId, setSessionId] = useState(initialValue || '')
  const [showHelp, setShowHelp] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (sessionId.trim()) {
      onSave(sessionId.trim())
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-dark-800 rounded-2xl border border-dark-600 w-full max-w-lg mx-4 shadow-2xl">
        {/* 头部 */}
        <div className="p-6 border-b border-dark-600">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-purple to-accent-pink flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                </svg>
              </div>
              <div>
                <h2 className="text-lg font-semibold">API 配置</h2>
                <p className="text-sm text-gray-500">设置即梦AI SessionId</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg bg-dark-700 hover:bg-dark-600 flex items-center justify-center transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* 内容 */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Session ID
            </label>
            <input
              type="text"
              value={sessionId}
              onChange={(e) => setSessionId(e.target.value)}
              placeholder="请输入即梦AI的SessionId"
              className="w-full px-4 py-3 bg-dark-700 border border-dark-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-accent-purple focus:ring-1 focus:ring-accent-purple transition-all"
            />
            <p className="mt-2 text-xs text-gray-500">
              SessionId 将安全存储在浏览器本地
            </p>
          </div>

          {/* 帮助说明 */}
          <div className="bg-dark-700/50 rounded-lg">
            <button
              type="button"
              onClick={() => setShowHelp(!showHelp)}
              className="w-full px-4 py-3 flex items-center justify-between text-sm text-gray-400 hover:text-gray-300 transition-colors"
            >
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                如何获取SessionId？
              </span>
              <svg 
                className={`w-4 h-4 transition-transform ${showHelp ? 'rotate-180' : ''}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            {showHelp && (
              <div className="px-4 pb-4 space-y-3 text-sm text-gray-400">
                <div className="space-y-2">
                  <p className="font-medium text-gray-300">步骤1：登录即梦AI</p>
                  <p>访问 <a href="https://jimeng.jianying.com" target="_blank" rel="noopener noreferrer" className="text-accent-purple hover:underline">jimeng.jianying.com</a> 并登录你的账号</p>
                </div>
                <div className="space-y-2">
                  <p className="font-medium text-gray-300">步骤2：打开开发者工具</p>
                  <p>按 F12 打开浏览器开发者工具，切换到 Network（网络）标签</p>
                </div>
                <div className="space-y-2">
                  <p className="font-medium text-gray-300">步骤3：复制SessionId</p>
                  <p>在控制台中执行以下代码，或在请求中找到 session_id：</p>
                  <code className="block bg-dark-900 p-2 rounded text-xs text-accent-cyan">
                    document.cookie.split(';').find(c => c.includes('sessionid'))?.split('=')[1]
                  </code>
                </div>
                <div className="space-y-2">
                  <p className="font-medium text-gray-300">步骤4：粘贴并保存</p>
                  <p>将获取到的 SessionId 粘贴到上方输入框并点击保存</p>
                </div>
              </div>
            )}
          </div>

          {/* 按钮 */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 bg-dark-700 hover:bg-dark-600 rounded-lg font-medium transition-colors"
            >
              取消
            </button>
            <button
              type="submit"
              disabled={!sessionId.trim()}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-accent-purple to-accent-pink hover:opacity-90 rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              保存
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
