/**
 * 认证相关接口
 */
import request, { type ApiResponse } from '@/utils/request'
import type { CustomRequestOptions } from '@/interceptors/request'

/**
 * 发送验证码请求参数
 */
export interface SendCodeParams {
  /** 手机号 */
  phone: string
  /** 验证码类型：login-登录，register-注册 */
  type?: 'login' | 'register'
}

/**
 * 登录请求参数
 */
export interface LoginParams {
  /** 手机号 */
  phone: string
  /** 验证码 */
  code: string
}

/**
 * 登录响应数据
 */
export interface LoginResponse {
  /** 用户token */
  token: string
  /** 用户信息 */
  userInfo: {
    id: string
    phone: string
    name: string
    avatar?: string
    role?: 'chef' | 'server'
    status?: 'pending' | 'approved' | 'rejected'
  }
}

/**
 * 实名认证请求参数
 */
export interface RealNameAuthParams {
  /** 真实姓名 */
  realName: string
  /** 身份证号 */
  idCard: string
  /** 身份证正面照 */
  idCardFront: string
  /** 身份证反面照 */
  idCardBack: string
}

/**
 * 发送验证码
 * @param data 请求参数
 * @param options 请求选项
 */
export const sendVerifyCode = (
  data: SendCodeParams,
  options?: CustomRequestOptions
) => {
  return request<null>('/api/auth/send-code', {
    method: 'POST',
    data,
    ...options
  })
}

/**
 * 手机号验证码登录
 * @param data 登录信息
 * @param options 请求选项
 */
export const login = (data: LoginParams, options?: CustomRequestOptions) => {
  return request<LoginResponse>('/api/auth/login', {
    method: 'POST',
    data,
    ...options
  })
}

/**
 * 退出登录
 * @param options 请求选项
 */
export const logout = (options?: CustomRequestOptions) => {
  return request<null>('/api/auth/logout', {
    method: 'POST',
    ...options
  })
}

/**
 * 实名认证
 * @param data 认证信息
 * @param options 请求选项
 */
export const realNameAuth = (
  data: RealNameAuthParams,
  options?: CustomRequestOptions
) => {
  return request<null>('/api/auth/real-name', {
    method: 'POST',
    data,
    ...options
  })
}
