import { useState, useCallback } from 'react'
import axios from 'axios'

const API_BASE_URL = import.meta.env.PROD 
  ? '/api' 
  : 'http://localhost:3000/api'

export default function useJimengApi() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const getSessionId = () => {
    return localStorage.getItem('jimeng_session_id')
  }

  const generateImage = useCallback(async ({ prompt, width, height }) => {
    setIsLoading(true)
    setError(null)

    try {
      const sessionId = getSessionId()
      if (!sessionId) {
        throw new Error('请先配置API密钥')
      }

      const response = await axios.post(
        `${API_BASE_URL}/jimeng`,
        {
          action: 'generate_image',
          data: {
            prompt,
            width,
            height,
          }
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'x-session-id': sessionId,
          }
        }
      )

      if (response.data.error) {
        throw new Error(response.data.error)
      }

      return response.data
    } catch (err) {
      const errorMessage = err.response?.data?.error || err.message || '生成图片失败'
      setError(errorMessage)
      throw new Error(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const generateVideo = useCallback(async ({ image_url, duration }) => {
    setIsLoading(true)
    setError(null)

    try {
      const sessionId = getSessionId()
      if (!sessionId) {
        throw new Error('请先配置API密钥')
      }

      const response = await axios.post(
        `${API_BASE_URL}/jimeng`,
        {
          action: 'generate_video',
          data: {
            image_url,
            duration,
          }
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'x-session-id': sessionId,
          }
        }
      )

      if (response.data.error) {
        throw new Error(response.data.error)
      }

      return response.data
    } catch (err) {
      const errorMessage = err.response?.data?.error || err.message || '生成视频失败'
      setError(errorMessage)
      throw new Error(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const checkVideoStatus = useCallback(async (taskId) => {
    try {
      const sessionId = getSessionId()
      if (!sessionId) {
        throw new Error('请先配置API密钥')
      }

      const response = await axios.post(
        `${API_BASE_URL}/jimeng`,
        {
          action: 'check_video_status',
          data: {
            task_id: taskId,
          }
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'x-session-id': sessionId,
          }
        }
      )

      return response.data
    } catch (err) {
      throw new Error(err.response?.data?.error || err.message || '查询视频状态失败')
    }
  }, [])

  return {
    generateImage,
    generateVideo,
    checkVideoStatus,
    isLoading,
    error,
    setError,
  }
}
