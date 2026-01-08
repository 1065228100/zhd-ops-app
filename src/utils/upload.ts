import { useUserStore } from '@/stores/user'
import type { ApiResponse } from '@/utils/request'

// API基准地址
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api.zhangdeng.com'

/**
 * 上传文件响应格式（通用文件上传）
 */
export interface UploadFileResponse {
  /** 文件URL */
  url: string
  /** 文件名 */
  filename: string
  /** 文件大小 */
  size: number
  /** 文件类型 */
  type: string
}

/**
 * 上传图片响应格式（图片上传接口返回字符串URL）
 */
export type UploadPictureResponse = string

/**
 * 上传选项
 */
export interface UploadOptions {
  /** 上传的文件路径 */
  filePath: string
  /** 文件对应的 key，开发者在服务器端通过这个 key 可以获取到文件二进制内容 */
  name?: string
  /** HTTP 请求 Header，header 中不能设置 Referer */
  header?: Record<string, string>
  /** HTTP 请求中其他额外的 form data */
  formData?: Record<string, any>
  /** 超时时间，单位 ms */
  timeout?: number
  /** 是否隐藏加载提示 */
  hideLoading?: boolean
  /** 是否隐藏错误提示 */
  hideErrorToast?: boolean
}

/**
 * 基础上传配置
 */
interface BaseUploadConfig {
  url: string
  name: string
  getHeader: (token: string) => Record<string, string>
  isSuccess: (data: any) => boolean
}

/**
 * 判断业务响应是否成功
 */
const isResponseSuccess = (data: any): boolean => {
  return data.success === true || data.code === 0 || data.code === 200
}

/**
 * 基础上传函数 - 消除重复代码
 */
const baseUpload = <T>(
  options: UploadOptions,
  config: BaseUploadConfig
): Promise<ApiResponse<T>> => {
  return new Promise((resolve, reject) => {
    const userStore = useUserStore()
    const token = userStore.token

    // 显示加载提示
    if (!options.hideLoading) {
      uni.showLoading({
        title: '上传中...',
        mask: true
      })
    }

    const uploadTask = uni.uploadFile({
      url: BASE_URL + config.url,
      filePath: options.filePath,
      name: config.name,
      header: {
        ...config.getHeader(token),
        ...options.header
      },
      formData: options.formData,
      timeout: options.timeout || 60000,
      success: (res) => {
        uni.hideLoading()

        if (res.statusCode === 200) {
          try {
            const data = typeof res.data === 'string' ? JSON.parse(res.data) : res.data
            if (config.isSuccess(data)) {
              resolve(data)
            } else {
              if (!options.hideErrorToast) {
                uni.showToast({
                  title: data.msg || data.message || '上传失败',
                  icon: 'none'
                })
              }
              reject(data)
            }
          } catch (error) {
            if (!options.hideErrorToast) {
              uni.showToast({
                title: '上传失败，数据解析错误',
                icon: 'none'
              })
            }
            reject(error)
          }
        } else {
          if (!options.hideErrorToast) {
            uni.showToast({
              title: '上传失败',
              icon: 'none'
            })
          }
          reject(res)
        }
      },
      fail: (err) => {
        uni.hideLoading()
        if (!options.hideErrorToast) {
          // 针对不同错误类型给出更明确的提示
          const errMsg = err?.errMsg || ''
          let toastMsg = '上传失败，请检查网络'
          if (errMsg.includes('timeout')) {
            toastMsg = '上传超时，请检查网络后重试'
          } else if (errMsg.includes('abort')) {
            toastMsg = '上传已取消'
          }
          uni.showToast({
            title: toastMsg,
            icon: 'none',
            duration: 2000
          })
        }
        reject(err)
      }
    })

    // 监听上传进度
    uploadTask.onProgressUpdate((res) => {
      console.log('上传进度', res.progress)
    })
  })
}

/**
 * 上传文件到服务器（通用文件上传）
 * @param options 上传选项
 * @returns 返回上传结果
 */
export const uploadFile = (options: UploadOptions): Promise<ApiResponse<UploadFileResponse>> => {
  return baseUpload<UploadFileResponse>(options, {
    url: '/api/upload/file',
    name: options.name || 'file',
    getHeader: (token) => ({
      Authorization: `Bearer ${token}`,
      Token: token
    }),
    isSuccess: isResponseSuccess
  })
}

/**
 * 上传图片到服务器（图片专用接口）
 * @param options 上传选项
 * @returns 返回上传结果，data 为图片URL字符串
 */
export const uploadPicture = (
  options: UploadOptions
): Promise<ApiResponse<UploadPictureResponse>> => {
  return baseUpload<UploadPictureResponse>(options, {
    url: '/web/file/create/picture',
    name: 'picture',
    getHeader: (token) => ({
      Token: token
    }),
    isSuccess: isResponseSuccess
  })
}

/**
 * 上传多个文件
 * @param filePaths 文件路径数组
 * @param options 上传选项（可选）
 * @returns 返回所有上传结果
 */
export const uploadFiles = async (
  filePaths: string[],
  options?: Omit<UploadOptions, 'filePath'>
): Promise<ApiResponse<UploadFileResponse>[]> => {
  const uploadTasks = filePaths.map((filePath) =>
    uploadFile({
      filePath,
      ...options
    })
  )
  return Promise.all(uploadTasks)
}

/**
 * 选择图片并上传
 * @param count 最多可以选择的图片张数，默认9张
 * @param options 上传选项（可选）
 * @returns 返回上传结果
 */
export const chooseAndUploadImage = async (
  count: number = 9,
  options?: Omit<UploadOptions, 'filePath'>
): Promise<ApiResponse<UploadFileResponse>[]> => {
  return new Promise((resolve, reject) => {
    uni.chooseImage({
      count,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: async (res) => {
        try {
          const filePaths = Array.isArray(res.tempFilePaths)
            ? res.tempFilePaths
            : [res.tempFilePaths]
          const results = await uploadFiles(filePaths, options)
          resolve(results)
        } catch (error) {
          reject(error)
        }
      },
      fail: (err) => {
        reject(err)
      }
    })
  })
}

/**
 * 选择视频并上传
 * @param options 上传选项（可选）
 * @returns 返回上传结果
 */
export const chooseAndUploadVideo = async (
  options?: Omit<UploadOptions, 'filePath'>
): Promise<ApiResponse<UploadFileResponse>> => {
  return new Promise((resolve, reject) => {
    uni.chooseVideo({
      sourceType: ['album', 'camera'],
      maxDuration: 60,
      camera: 'back',
      success: async (res) => {
        try {
          const result = await uploadFile({
            filePath: res.tempFilePath,
            ...options
          })
          resolve(result)
        } catch (error) {
          reject(error)
        }
      },
      fail: (err) => {
        reject(err)
      }
    })
  })
}
