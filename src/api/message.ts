/**
 * 消息相关接口
 */
import request from '@/utils/request'
import type { CustomRequestOptions } from '@/interceptors/request'

// ==================== 类型定义 ====================

/**
 * 消息类型枚举
 */
export enum MessageType {
  /** 审核 */
  APPROVE = 'APPROVE',
  /** 试菜 */
  EXAMINE = 'EXAMINE',
  /** 订单 */
  ORDER = 'ORDER',
  /** 奖励 */
  REWARD = 'REWARD',
  /** 邀请 */
  INVITATION = 'INVITATION',
  /** 系统 */
  SYSTEM = 'SYSTEM'
}

/**
 * 消息分页查询参数
 */
export interface MessagePageParams {
  /** 起始页 */
  pageNo?: number
  /** 分页大小，默认为10 */
  pageSize?: number
  /** 消息类型 */
  messageType?: MessageType
  /** 是否已读|0-未读、1-已读 */
  isRead?: number
  /** 开始时间 */
  startTime?: string
  /** 结束时间 */
  endTime?: string
  /** 追踪ID */
  traceId?: string
}

/**
 * 消息项
 */
export interface MessageItem {
  /** 消息ID */
  id: number
  /** 标题 */
  title: string
  /** 内容 */
  content: string
  /** 创建时间 */
  createTime: string
  /** 是否已读|0-未读、1-已读 */
  isRead: number
  /** 消息类型 */
  messageType: string
  /** 消息子类 */
  messageSubType: string
  /** 跳转地址 */
  uri: string
}

/**
 * 消息分页响应
 */
export interface MessagePageResponse {
  /** 分页列表 */
  result: MessageItem[]
  /** 分页总条数 */
  total: number
  /** 是否为空 */
  empty?: boolean
}

/**
 * 消息设置
 */
export interface MessageSettings {
  /** 审核通知 */
  audit: boolean
  /** 试菜试岗通知 */
  trial: boolean
  /** 订单通知 */
  order: boolean
  /** 奖励通知 */
  reward: boolean
  /** 邀请通知 */
  invitation: boolean
  /** 系统通知 */
  system: boolean
  /** 红点提醒 */
  badge: boolean
  /** 推送声音 */
  sound: boolean
}

// ==================== API 函数 ====================

/**
 * 我的消息-分页查询列表
 * @param data 查询参数
 * @param options 请求选项
 */
export const getMessagePage = (
  data?: MessagePageParams,
  options?: Omit<CustomRequestOptions, 'url' | 'method'>
) => {
  return request<MessagePageResponse>('/message/mine/page', {
    method: 'POST',
    data,
    ...options
  })
}

/**
 * 我的消息-单条消息已读
 * @param messageId 消息ID
 * @param options 请求选项
 */
export const markMessageRead = (
  messageId: number | string,
  options?: Omit<CustomRequestOptions, 'url' | 'method'>
) => {
  return request<object>('/message/mine/read', {
    method: 'GET',
    params: { messageId },
    ...options
  })
}

/**
 * 我的消息-一键已读（可按消息类型）
 * @param messageType 消息类型（可选，不传代表已读所有消息）
 * @param options 请求选项
 */
export const markAllMessageRead = (
  messageType?: MessageType,
  options?: Omit<CustomRequestOptions, 'url' | 'method'>
) => {
  return request<object>('/message/mine/read_all', {
    method: 'GET',
    params: messageType ? { messageType } : undefined,
    ...options
  })
}

/**
 * 我的消息-批量删除
 * @param ids 消息ID数组
 * @param options 请求选项
 */
export const deleteMessages = (
  ids: number[],
  options?: Omit<CustomRequestOptions, 'url' | 'method'>
) => {
  return request<object>('/message/mine/delete', {
    method: 'POST',
    data: ids,
    ...options
  })
}

/**
 * 获取消息设置
 * @param options 请求选项
 */
export const getMessageSettings = (options?: CustomRequestOptions) => {
  return request<MessageSettings>('/api/message/settings', {
    method: 'GET',
    ...options
  })
}

/**
 * 更新消息设置
 * @param data 设置信息
 * @param options 请求选项
 */
export const updateMessageSettings = (
  data: Partial<MessageSettings>,
  options?: CustomRequestOptions
) => {
  return request<null>('/api/message/settings', {
    method: 'PUT',
    data,
    ...options
  })
}
