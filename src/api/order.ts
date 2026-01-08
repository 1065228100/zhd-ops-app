/**
 * 订单相关接口
 */
import request from '@/utils/request'
import type { CustomRequestOptions } from '@/interceptors/request'
import type { Order, OrderStatus, OrderFilter } from '@/types/order'

/**
 * 订单列表查询参数
 */
export interface OrderListParams {
  /** 订单状态 */
  status?: OrderStatus
  /** 结算状态：pending_settlement-待结算，settled-已结算 */
  settlementStatus?: 'pending_settlement' | 'settled'
  /** 页码 */
  pageNo?: number
  /** 每页数量 */
  pageSize?: number
}

/**
 * 订单统计数据
 */
export interface OrderStats {
  /** 待接单数量 */
  pendingCount: number
  /** 进行中数量 */
  inProgressCount: number
  /** 已完成数量 */
  completedCount: number
  /** 待结算数量 */
  pendingSettlementCount: number
}

/**
 * 取消订单参数
 */
export interface CancelOrderParams {
  /** 订单ID */
  orderId: string
  /** 取消原因 */
  reason: string
}

/**
 * 获取订单列表
 * @param params 查询参数
 * @param options 请求选项
 */
export const getOrderList = (
  params?: OrderListParams,
  options?: CustomRequestOptions
) => {
  return request<{ list: Order[]; total: number }>('/api/order/list', {
    method: 'GET',
    params,
    ...options
  })
}

/**
 * 获取订单详情
 * @param orderId 订单ID
 * @param options 请求选项
 */
export const getOrderDetail = (orderId: string, options?: CustomRequestOptions) => {
  return request<Order>(`/api/order/${orderId}`, {
    method: 'GET',
    ...options
  })
}

/**
 * 获取订单统计
 * @param options 请求选项
 */
export const getOrderStats = (options?: CustomRequestOptions) => {
  return request<OrderStats>('/api/order/stats', {
    method: 'GET',
    ...options
  })
}

/**
 * 接单
 * @param orderId 订单ID
 * @param options 请求选项
 */
export const acceptOrder = (orderId: string, options?: CustomRequestOptions) => {
  return request<null>(`/api/order/${orderId}/accept`, {
    method: 'POST',
    ...options
  })
}

/**
 * 开始服务
 * @param orderId 订单ID
 * @param options 请求选项
 */
export const startService = (orderId: string, options?: CustomRequestOptions) => {
  return request<null>(`/api/order/${orderId}/start`, {
    method: 'POST',
    ...options
  })
}

/**
 * 完成服务
 * @param orderId 订单ID
 * @param options 请求选项
 */
export const completeService = (orderId: string, options?: CustomRequestOptions) => {
  return request<null>(`/api/order/${orderId}/complete`, {
    method: 'POST',
    ...options
  })
}

/**
 * 取消订单
 * @param data 取消信息
 * @param options 请求选项
 */
export const cancelOrder = (
  data: CancelOrderParams,
  options?: CustomRequestOptions
) => {
  return request<null>('/api/order/cancel', {
    method: 'POST',
    data,
    ...options
  })
}
