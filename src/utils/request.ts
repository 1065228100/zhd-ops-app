import type { CustomRequestOptions } from '@/interceptors/request'
import { useUserStore } from '@/stores/user'

/**
 * 通用响应格式
 */
export interface ApiResponse<T = any> {
  code: number
  message: string
  msg?: string
  success?: boolean
  data: T
}

/**
 * 处理登录过期
 * @param message 提示消息
 * @param hideErrorToast 是否隐藏错误提示
 */
const handleLoginExpired = (message: string, hideErrorToast?: boolean) => {
  const userStore = useUserStore()
  userStore.clearUserInfo()

  if (!hideErrorToast) {
    uni.showModal({
      title: '提示',
      content: message,
      showCancel: false,
      success: () => {
        uni.reLaunch({
          url: '/pages/auth/login'
        })
      }
    })
  } else {
    // 即使隐藏错误提示，也要跳转登录
    setTimeout(() => {
      uni.reLaunch({
        url: '/pages/auth/login'
      })
    }, 100)
  }
}

/**
 * 请求方法: 封装 uni.request
 * @param options 请求参数
 * @returns 返回 Promise 对象
 */
const http = <T>(options: CustomRequestOptions) => {
  return new Promise<ApiResponse<T>>((resolve, reject) => {
    const requestTask = uni.request({
      ...options,
      dataType: 'json',
      // #ifndef MP-WEIXIN
      responseType: 'json',
      // #endif
      success(res) {
        // 将 requestKey 添加到响应对象中，以便拦截器访问
        if (options._requestKey) {
          // @ts-ignore
          if (!res.config) res.config = {}
          // @ts-ignore
          res.config._requestKey = options._requestKey
        }

        // 状态码 2xx，参考 axios 的设计
        if (res.statusCode >= 200 && res.statusCode < 300) {
          const data = res.data as ApiResponse<T>
          // 检查业务码，成功码白名单
          const successCodes = [200, 201, 0]
          if (data.success === true || successCodes.includes(data.code)) {
            resolve(data)
          } else {
            // 检查是否为登录过期状态码（业务码）
            const expiredCodes = [401, 600, 601]
            if (expiredCodes.includes(data.code)) {
              handleLoginExpired(
                data.msg || data.message || '登录已过期，请重新登录',
                options.hideErrorToast
              )
              reject(data)
            } else {
              // 其他业务逻辑失败
              uni.showToast({
                icon: 'none',
                title: data.msg || data.message || '请求失败'
              })
              reject(data)
            }
          }
        } else {
          // 其他 HTTP 错误（包括 401、403、404、500 等）
          const errorMsg = (res.data as ApiResponse)?.msg ||
                          (res.data as ApiResponse)?.message ||
                          '请求错误'

          // 如果是 401 状态码，也作为登录过期处理
          if (res.statusCode === 401) {
            handleLoginExpired(errorMsg, options.hideErrorToast)
          } else {
            !options.hideErrorToast &&
              uni.showToast({
                icon: 'none',
                title: errorMsg
              })
          }
          reject(res)
        }
      },
      fail(err) {
        // 将 requestKey 添加到错误对象中
        if (options._requestKey) {
          // @ts-ignore
          err._requestKey = options._requestKey
        }

        // 只有在未设置 hideErrorToast 时才显示错误提示
        if (!options.hideErrorToast) {
          uni.showToast({
            icon: 'none',
            title: '网络错误，换个网络试试'
          })
        }
        reject(err)
      }
    })

    // 监听取消信号
    if (options.signal) {
      options.signal.addEventListener('abort', () => {
        requestTask.abort()
        const error = new Error('Canceled')
        error.name = 'AbortError'
        reject(error)
      })
    }
  })
}

/**
 * 标准 request 方法
 */
export default function request<T = unknown>(
  url: string,
  options: Omit<CustomRequestOptions, 'url'> & {
    params?: Record<string, unknown>
    headers?: Record<string, unknown>
  } = {}
) {
  const requestOptions: CustomRequestOptions = {
    url,
    ...options
  }

  // 兼容 params 参数名
  if (options.params) {
    requestOptions.query = options.params as Record<string, any>
    delete requestOptions.params
  }

  // 兼容 headers 参数名
  if (options.headers) {
    requestOptions.header = options.headers as Record<string, any>
    delete requestOptions.headers
  }

  return http<T>(requestOptions)
}

/**
 * GET 请求
 */
export const get = <T = unknown>(
  url: string,
  params?: Record<string, unknown>,
  options?: Omit<CustomRequestOptions, 'url' | 'method' | 'data'>
) => {
  return request<T>(url, {
    method: 'GET',
    params,
    ...options
  })
}

/**
 * POST 请求
 */
export const post = <T = unknown>(
  url: string,
  data?: Record<string, unknown> | any,
  options?: Omit<CustomRequestOptions, 'url' | 'method'>
) => {
  return request<T>(url, {
    method: 'POST',
    data,
    ...options
  })
}

/**
 * PUT 请求
 */
export const put = <T = unknown>(
  url: string,
  data?: Record<string, unknown> | any,
  options?: Omit<CustomRequestOptions, 'url' | 'method'>
) => {
  return request<T>(url, {
    method: 'PUT',
    data,
    ...options
  })
}

/**
 * DELETE 请求
 */
export const del = <T = unknown>(
  url: string,
  params?: Record<string, unknown>,
  options?: Omit<CustomRequestOptions, 'url' | 'method' | 'data'>
) => {
  return request<T>(url, {
    method: 'DELETE',
    params,
    ...options
  })
}
