import { useUserStore } from '@/stores/user'

export interface CustomRequestOptions extends UniApp.RequestOptions {
  /** 查询参数 */
  query?: Record<string, any>
  /** 出错时是否隐藏错误提示 */
  hideErrorToast?: boolean
  /** 请求取消信号 */
  signal?: AbortSignal
  /** 内部使用的请求唯一标识 */
  _requestKey?: string
}

// API基准地址
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://tyunshan-customized.evisioncn.com/api'

// 存储请求配置的 Map（用于在 fail 回调中访问配置）
const requestConfigMap = new Map<
  string,
  {
    hideErrorToast?: boolean
    timestamp: number
  }
>()

// 清理过期的请求配置（超过5分钟）
setInterval(() => {
  const now = Date.now()
  for (const [key, config] of requestConfigMap.entries()) {
    if (now - config.timestamp > 5 * 60 * 1000) {
      requestConfigMap.delete(key)
    }
  }
}, 60000)

const generateRequestKey = (url: string, method: string = 'GET') => {
  return `${method}:${url}:${Date.now()}`
}

/**
 * 请求拦截器配置
 */
const httpInterceptor = {
  invoke(options: CustomRequestOptions) {
    // 保存原始URL用于日志
    const originalUrl = options.url || ''

    // 生成请求唯一标识并存储配置
    const requestKey = generateRequestKey(originalUrl, options.method || 'GET')
    options._requestKey = requestKey
    requestConfigMap.set(requestKey, {
      hideErrorToast: options.hideErrorToast,
      timestamp: Date.now()
    })

    // 处理查询参数
    if (options.query) {
      const queryString = Object.keys(options.query)
        .map((key) => `${key}=${encodeURIComponent(options.query![key])}`)
        .join('&')

      if (originalUrl.includes('?')) {
        options.url = `${originalUrl}&${queryString}`
      } else {
        options.url = `${originalUrl}?${queryString}`
      }
    }

    // 拼接基准地址
    if (!options.url!.startsWith('http')) {
      options.url = BASE_URL + options.url
    }

    // 设置请求超时
    if (!options.timeout || options.timeout < 30000) {
      options.timeout = 30000 // 默认30s
    }

    // 添加请求头（不设置 Content-Type，让 uni.uploadFile 自动处理 multipart/form-data）
    options.header = {
      ...options.header
    }

    // 添加身份验证
    const userStore = useUserStore()
    const token = userStore.token
    if (token) {
      // options.header.Authorization = `Bearer ${token}`
      options.header.token = token
    }

    // 打印请求日志（仅开发环境）
    if (import.meta.env.DEV) {
      console.group(
        `%c📤 API请求 ${options.method || 'GET'} ${originalUrl}`,
        'color: #4CAF50; font-weight: bold;'
      )
      console.log('🔗 完整URL:', options.url)
      console.log('📋 请求方式:', options.method || 'GET')
      if (options.query) {
        console.log('🔍 Query参数:', options.query)
      }
      if (options.data) {
        console.log('📦 请求数据:', options.data)
      }
      if (options.header) {
        console.log('📝 请求头:', options.header)
      }
      console.log('⏰ 发起时间:', new Date().toLocaleString())
      console.groupEnd()
    }
  }
}

/**
 * 普通请求拦截器（设置 Content-Type: application/json）
 */
const requestInterceptorHandler = {
  invoke(options: CustomRequestOptions) {
    // 先执行通用拦截逻辑
    httpInterceptor.invoke(options)

    // 普通请求设置 Content-Type
    if (!options.header!['Content-Type'] && !options.header!['content-type']) {
      options.header!['Content-Type'] = 'application/json'
    }
  }
}

/**
 * 响应拦截器配置
 */
const responseInterceptor = {
  success(response: any) {
    // 清理请求配置
    const requestKey = response.config?._requestKey
    if (requestKey) {
      requestConfigMap.delete(requestKey)
    }

    // 打印响应日志（仅开发环境）
    if (import.meta.env.DEV) {
      const url = response.config?.url || '未知URL'
      console.group(`%c📥 API响应 ${url}`, 'color: #2196F3; font-weight: bold;')
      console.log('📊 HTTP状态码:', response.statusCode)
      console.log('📦 响应数据:', response.data)
      console.log('⏰ 响应时间:', new Date().toLocaleString())
      console.groupEnd()
    }

    const res = response.data

    // 处理字符串响应（文件上传等）
    if (typeof res === 'string') {
      return res
    }

    // 直接返回响应数据，业务码检查交给 request.ts 处理
    return res
  },

  fail(error: any) {
    // 获取请求配置
    let requestKey = error.config?._requestKey
    if (!requestKey && error._requestKey) {
      requestKey = error._requestKey
    }

    const config = requestKey ? requestConfigMap.get(requestKey) : undefined
    const hideErrorToast = config?.hideErrorToast || false

    // 清理请求配置
    if (requestKey) {
      requestConfigMap.delete(requestKey)
    }

    // 打印错误日志（仅开发环境）
    if (import.meta.env.DEV) {
      const url = error.config?.url || error.errMsg || '未知URL'
      console.group(`%c❌ API失败 ${url}`, 'color: #F44336; font-weight: bold;')
      console.log('❗ 错误信息:', error)
      console.log('⏰ 失败时间:', new Date().toLocaleString())
      console.groupEnd()
    }

    // 网络错误处理
    if (!hideErrorToast) {
      uni.showToast({
        title: '网络错误，请检查网络连接',
        icon: 'none',
        duration: 2000
      })
    }

    return Promise.reject(error)
  }
}

/**
 * 请求拦截器安装
 */
export const requestInterceptor = {
  install() {
    // 拦截 request 请求（设置 Content-Type: application/json）
    uni.addInterceptor('request', {
      invoke: requestInterceptorHandler.invoke,
      success: responseInterceptor.success,
      fail: responseInterceptor.fail
    })

    // 拦截 uploadFile 文件上传（不设置 Content-Type，让其自动使用 multipart/form-data）
    uni.addInterceptor('uploadFile', {
      invoke: httpInterceptor.invoke,
      success: responseInterceptor.success,
      fail: responseInterceptor.fail
    })
  }
}
