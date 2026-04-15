/**
 * 即梦AI API 代理
 * Vercel Serverless Function
 * 
 * 注意：此文件在本地开发时需要放在 api/jimeng.js
 * 部署到 Vercel 后会自动作为 API 路由运行
 */

export default async function handler(req, res) {
  // 设置 CORS
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-session-id')

  // 处理 OPTIONS 请求
  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  // 只允许 POST 请求
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const sessionId = req.headers['x-session-id']
    
    if (!sessionId) {
      return res.status(400).json({ error: '缺少 sessionId' })
    }

    const { action, data } = req.body

    // 即梦AI API 配置
    const JIMENG_API_BASE = 'https://jimeng.jianying.com'

    let result

    switch (action) {
      case 'generate_image':
        // 文生图 API
        // 即梦API文档：POST /v1/images/generations
        const imageResponse = await fetch(`${JIMENG_API_BASE}/v1/images/generations`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Cookie': `sessionid=${sessionId}`,
          },
          body: JSON.stringify({
            prompt: data.prompt,
            width: data.width || 1024,
            height: data.height || 1024,
            num_images: 4,
          }),
        })

        if (!imageResponse.ok) {
          const errorText = await imageResponse.text()
          console.error('即梦API错误:', errorText)
          return res.status(imageResponse.status).json({ 
            error: `即梦API请求失败: ${imageResponse.status}` 
          })
        }

        result = await imageResponse.json()
        break

      case 'generate_video':
        // 图生视频 API
        // 即梦使用 Seedance 模型生成视频
        const videoResponse = await fetch(`${JIMENG_API_BASE}/v1/videos/generations`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Cookie': `sessionid=${sessionId}`,
          },
          body: JSON.stringify({
            model: 'seedance',
            input_image_url: data.image_url,
            duration: data.duration || 5,
          }),
        })

        if (!videoResponse.ok) {
          const errorText = await videoResponse.text()
          console.error('即梦API错误:', errorText)
          return res.status(videoResponse.status).json({ 
            error: `即梦API请求失败: ${videoResponse.status}` 
          })
        }

        result = await videoResponse.json()
        break

      case 'check_video_status':
        // 查询视频生成状态
        const statusResponse = await fetch(`${JIMENG_API_BASE}/v1/videos/generations/${data.task_id}`, {
          method: 'GET',
          headers: {
            'Cookie': `sessionid=${sessionId}`,
          },
        })

        if (!statusResponse.ok) {
          return res.status(statusResponse.status).json({ 
            error: `查询状态失败: ${statusResponse.status}` 
          })
        }

        result = await statusResponse.json()
        break

      default:
        return res.status(400).json({ error: '未知的操作类型' })
    }

    return res.status(200).json(result)

  } catch (error) {
    console.error('API代理错误:', error)
    return res.status(500).json({ 
      error: error.message || '服务器内部错误' 
    })
  }
}
