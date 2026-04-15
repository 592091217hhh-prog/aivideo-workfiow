import React, { useState, useCallback } from 'react'
import { Handle, Position } from 'reactflow'
import useJimengApi from '../../hooks/useJimengApi'

export default function ImageToVideoNode({ id, data, selected }) {
  const [inputImage, setInputImage] = useState(data.inputImage || null)
  const [duration, setDuration] = useState(data.duration || 5)
  const [generatedVideo, setGeneratedVideo] = useState(data.generatedVideo || null)
  const [isGenerating, setIsGenerating] = useState(false)
  
  const { generateVideo, isLoading, error, setError } = useJimengApi()

  const durations = [3, 5, 10]

  // 处理从其他节点传来的图片
  React.useEffect(() => {
    if (data.outputImage && data.outputImage !== inputImage) {
      setInputImage(data.outputImage)
    }
  }, [data.outputImage])

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setInputImage(event.target?.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleGenerate = async () => {
    if (!inputImage) {
      setError('请先上传或选择一个图片')
      return
    }

    setIsGenerating(true)
    try {
      const result = await generateVideo({
        image_url: inputImage,
        duration: duration,
      })
      
      if (result) {
        setGeneratedVideo(result)
      }
    } catch (err) {
      setError(err.message || '生成视频失败')
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className={`w-80 bg-dark-800 rounded-xl border-2 transition-all ${
      selected ? 'border-accent-cyan shadow-lg shadow-accent-cyan/20' : 'border-dark-600'
    }`}>
      {/* 头部 */}
      <div className="px-4 py-3 border-b border-dark-600 bg-gradient-to-r from-accent-cyan/20 to-transparent rounded-t-xl">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-cyan to-accent-blue flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </div>
          <span className="font-semibold">图生视频</span>
        </div>
      </div>

      {/* 内容 */}
      <div className="p-4 space-y-4">
        {/* 输入图片 */}
        <div>
          <label className="block text-xs font-medium text-gray-400 mb-2">输入图片</label>
          {inputImage ? (
            <div className="relative aspect-video rounded-lg overflow-hidden bg-dark-700">
              <img
                src={inputImage}
                alt="输入图片"
                className="w-full h-full object-contain"
              />
              <button
                onClick={() => setInputImage(null)}
                className="absolute top-2 right-2 w-6 h-6 bg-dark-900/80 hover:bg-dark-900 rounded-full flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ) : (
            <label className="flex flex-col items-center justify-center aspect-video rounded-lg border-2 border-dashed border-dark-500 hover:border-accent-cyan cursor-pointer transition-colors">
              <svg className="w-8 h-8 text-gray-500 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-xs text-gray-500">点击上传图片</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          )}
          <p className="mt-1 text-xs text-gray-500">拖入或连接文生图节点</p>
        </div>

        {/* 参数设置 */}
        <div>
          <label className="block text-xs font-medium text-gray-400 mb-2">视频时长</label>
          <div className="flex gap-2">
            {durations.map((d) => (
              <button
                key={d}
                onClick={() => setDuration(d)}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                  duration === d
                    ? 'bg-accent-cyan text-dark-900'
                    : 'bg-dark-700 hover:bg-dark-600 text-gray-300'
                }`}
              >
                {d}秒
              </button>
            ))}
          </div>
        </div>

        {/* 生成按钮 */}
        <button
          onClick={handleGenerate}
          disabled={isLoading || !inputImage}
          className="w-full py-2.5 bg-gradient-to-r from-accent-cyan to-accent-blue hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-medium text-sm flex items-center justify-center gap-2 transition-all"
        >
          {isLoading ? (
            <>
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              生成中...
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              生成视频
            </>
          )}
        </button>

        {/* 错误提示 */}
        {error && (
          <div className="p-2 bg-red-500/10 border border-red-500/30 rounded-lg text-xs text-red-400">
            {error}
          </div>
        )}

        {/* 生成结果 */}
        {generatedVideo && (
          <div>
            <label className="block text-xs font-medium text-gray-400 mb-2">生成结果</label>
            <div className="relative aspect-video rounded-lg overflow-hidden bg-dark-700">
              {generatedVideo.video_url ? (
                <video
                  src={generatedVideo.video_url}
                  controls
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="flex flex-col items-center justify-center h-full">
                  <div className="w-12 h-12 rounded-full bg-accent-cyan/20 flex items-center justify-center mb-2 animate-pulse-glow">
                    <svg className="w-6 h-6 text-accent-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </div>
                  <p className="text-xs text-gray-500">视频生成中，请稍候...</p>
                  <p className="text-xs text-gray-600 mt-1">任务ID: {generatedVideo.task_id}</p>
                </div>
              )}
            </div>
            {generatedVideo.video_url && (
              <a
                href={generatedVideo.video_url}
                download={`video-${Date.now()}.mp4`}
                className="mt-2 w-full py-2 bg-dark-700 hover:bg-dark-600 rounded-lg text-sm text-center flex items-center justify-center gap-2 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                下载视频
              </a>
            )}
          </div>
        )}
      </div>

      {/* 输入Handle */}
      <Handle
        type="target"
        position={Position.Left}
        className="w-3 h-3 bg-accent-purple border-2 border-dark-800"
        style={{ left: -6 }}
      />
    </div>
  )
}
