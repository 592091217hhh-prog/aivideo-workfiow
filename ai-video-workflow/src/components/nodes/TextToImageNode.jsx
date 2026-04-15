import React, { useState, useCallback } from 'react'
import { Handle, Position } from 'reactflow'
import useJimengApi from '../../hooks/useJimengApi'

export default function TextToImageNode({ id, data, selected }) {
  const [prompt, setPrompt] = useState(data.prompt || '')
  const [aspectRatio, setAspectRatio] = useState(data.aspectRatio || '1:1')
  const [resolution, setResolution] = useState(data.resolution || '1K')
  const [generatedImages, setGeneratedImages] = useState(data.generatedImages || [])
  const [selectedImage, setSelectedImage] = useState(null)
  
  const { generateImage, isLoading, error, setError } = useJimengApi()

  const aspectRatios = [
    { value: '1:1', label: '1:1', width: 1024, height: 1024 },
    { value: '16:9', label: '16:9', width: 1280, height: 720 },
    { value: '9:16', label: '9:16', width: 720, height: 1280 },
    { value: '4:3', label: '4:3', width: 1024, height: 768 },
    { value: '3:4', label: '3:4', width: 768, height: 1024 },
  ]

  const resolutions = ['1K', '2K', '4K']

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('请输入提示词')
      return
    }

    const ratio = aspectRatios.find(r => r.value === aspectRatio)
    const result = await generateImage({
      prompt: prompt.trim(),
      width: ratio?.width || 1024,
      height: ratio?.height || 1024,
    })

    if (result) {
      setGeneratedImages(result.images || [])
      setSelectedImage(result.images?.[0] || null)
    }
  }

  const handleSelectImage = (image) => {
    setSelectedImage(image)
    data.outputImage = image?.url
  }

  return (
    <div className={`w-80 bg-dark-800 rounded-xl border-2 transition-all ${
      selected ? 'border-accent-purple shadow-lg shadow-accent-purple/20' : 'border-dark-600'
    }`}>
      {/* 头部 */}
      <div className="px-4 py-3 border-b border-dark-600 bg-gradient-to-r from-accent-purple/20 to-transparent rounded-t-xl">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-purple to-accent-pink flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <span className="font-semibold">文生图</span>
        </div>
      </div>

      {/* 内容 */}
      <div className="p-4 space-y-4">
        {/* 提示词输入 */}
        <div>
          <label className="block text-xs font-medium text-gray-400 mb-2">提示词</label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="描述你想要生成的图片..."
            className="w-full px-3 py-2 bg-dark-700 border border-dark-600 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent-purple resize-none"
            rows={3}
          />
        </div>

        {/* 参数设置 */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-gray-400 mb-2">图片比例</label>
            <select
              value={aspectRatio}
              onChange={(e) => setAspectRatio(e.target.value)}
              className="w-full px-3 py-2 bg-dark-700 border border-dark-600 rounded-lg text-sm text-white focus:outline-none focus:border-accent-purple"
            >
              {aspectRatios.map((ratio) => (
                <option key={ratio.value} value={ratio.value}>
                  {ratio.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-400 mb-2">分辨率</label>
            <select
              value={resolution}
              onChange={(e) => setResolution(e.target.value)}
              className="w-full px-3 py-2 bg-dark-700 border border-dark-600 rounded-lg text-sm text-white focus:outline-none focus:border-accent-purple"
            >
              {resolutions.map((res) => (
                <option key={res} value={res}>
                  {res}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 生成按钮 */}
        <button
          onClick={handleGenerate}
          disabled={isLoading || !prompt.trim()}
          className="w-full py-2.5 bg-gradient-to-r from-accent-purple to-accent-pink hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-medium text-sm flex items-center justify-center gap-2 transition-all"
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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              生成图片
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
        {generatedImages.length > 0 && (
          <div>
            <label className="block text-xs font-medium text-gray-400 mb-2">
              生成结果 ({generatedImages.length}张)
            </label>
            <div className="grid grid-cols-2 gap-2">
              {generatedImages.map((img, idx) => (
                <div
                  key={idx}
                  onClick={() => handleSelectImage(img)}
                  className={`relative aspect-square rounded-lg overflow-hidden cursor-pointer border-2 transition-all ${
                    selectedImage?.url === img.url 
                      ? 'border-accent-purple shadow-lg' 
                      : 'border-transparent hover:border-dark-500'
                  }`}
                >
                  <img
                    src={img.url}
                    alt={`生成图片 ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                  {selectedImage?.url === img.url && (
                    <div className="absolute top-1 right-1 w-5 h-5 bg-accent-purple rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 输出Handle */}
      <Handle
        type="source"
        position={Position.Right}
        className="w-3 h-3 bg-accent-purple border-2 border-dark-800"
        style={{ right: -6 }}
      />
    </div>
  )
}
