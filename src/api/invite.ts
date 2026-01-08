/**
 * 邀请相关接口
 */
import request from '@/utils/request'
import type { CustomRequestOptions } from '@/interceptors/request'

// 从 chef.ts 导入共用枚举
export { ChefType, ChefLevel } from './chef'

// ==================== 枚举定义 ====================

/**
 * 厨师状态
 */
export enum ChefStatus {
  /** 待审核 */
  PENDING_REVIEW = 'PENDING_REVIEW',
  /** 审核不通过 */
  REVIEW_REJECTED = 'REVIEW_REJECTED',
  /** 待考核 */
  PENDING_ASSESSMENT = 'PENDING_ASSESSMENT',
  /** 考核通过 */
  ASSESSMENT_PASSED = 'ASSESSMENT_PASSED',
  /** 考核不通过 */
  ASSESSMENT_FAILED = 'ASSESSMENT_FAILED'
}

/**
 * 邀请审核状态
 */
export enum InviteStatus {
  /** 待审核 */
  PENDING_REVIEW = 'PENDING_REVIEW',
  /** 已发放 */
  ASSESSMENT_PASSED = 'ASSESSMENT_PASSED',
  /** 已拒绝 */
  ASSESSMENT_REJECTED = 'ASSESSMENT_REJECTED',
  /** 异常刷单 */
  EXCEPTION_ORDER = 'EXCEPTION_ORDER'
}

/**
 * 奖励状态
 */
export enum IncomeStatus {
  /** 未发放 */
  UNPAID = 'UNPAID',
  /** 已发放 */
  PAID = 'PAID',
  /** 已取消 */
  CANCELLED = 'CANCELLED'
}

// ==================== 类型定义 ====================

/**
 * 邀请评价信息
 */
export interface InviteRecordReview {
  /** 邀请评价评语 */
  comment?: string
  /** 邀请评价分值 */
  overallScore?: number
}

/**
 * 邀请记录项
 */
export interface InviteRecordItem {
  /** 邀请ID */
  invitationId: number
  /** 厨师ID */
  chefId: number
  /** 厨师名称 */
  chefName?: string
  /** 人员类型 */
  chefType?: string
  /** 人员类型名称 */
  chefTypeName?: string
  /** 厨师等级 */
  chefLevel?: string
  /** 厨师等级名称 */
  chefLevelName?: string
  /** 厨师状态 */
  chefStatus?: string
  /** 厨师状态名称 */
  chefStatusName?: string
  /** 年龄 */
  age?: number
  /** 性别 */
  gender?: string
  /** 联系方式 */
  contactPhone?: string
  /** 奖励金额 */
  amount?: number
  /** 奖励状态 */
  incomeStatus?: string
  /** 奖励状态名称 */
  incomeStatusName?: string
  /** 注册时间 */
  createTime?: string
  /** 邀请评价 */
  inviteRecordReview?: InviteRecordReview
}

/**
 * 邀请分页查询参数
 */
export interface InvitePageParams {
  /** 搜索关键字 */
  keyword?: string
  /** 起始页 */
  pageNo?: number
  /** 分页大小，默认为10 */
  pageSize?: number
  /** 审核状态 */
  status?: InviteStatus | string
}

/**
 * 邀请分页响应
 */
export interface InvitePageResponse {
  /** 是否为空 */
  empty?: boolean
  /** 分页列表 */
  result: InviteRecordItem[]
  /** 分页总条数 */
  total: number
}

/**
 * 创建邀请评价参数
 */
export interface CreateInviteReviewParams {
  /** 邀请ID */
  invitationId: number
  /** 邀请评价分值 */
  overallScore: number
  /** 邀请评价评语 */
  comment?: string
}

// ==================== 旧类型定义（兼容） ====================

/**
 * 邀请列表查询参数
 * @deprecated 使用 InvitePageParams 替代
 */
export interface InvitationListParams {
  /** 邀请状态 */
  status?: string
  /** 邀请类型 */
  role?: 'chef' | 'server'
  /** 页码 */
  pageNo?: number
  /** 每页数量 */
  pageSize?: number
}

/**
 * 邀请统计数据
 */
export interface InvitationStats {
  /** 总邀请数 */
  totalCount: number
  /** 待审核数 */
  pendingCount: number
  /** 已通过数 */
  approvedCount: number
  /** 已驳回数 */
  rejectedCount: number
  /** 累计奖励 */
  totalEarned: number
  /** 待发放奖励 */
  pendingReward: number
}

/**
 * 邀请评价参数
 * @deprecated 使用 CreateInviteReviewParams 替代
 */
export interface RateInviteeParams {
  /** 邀请记录ID */
  invitationId: string
  /** 评分（1-5） */
  stars: number
  /** 评价内容 */
  comment: string
}

/**
 * 生成邀请码
 * @param options 请求选项
 */
export const generateInviteCode = (options?: CustomRequestOptions) => {
  return request<{ code: string }>('/api/invite/code', {
    method: 'POST',
    ...options
  })
}

/**
 * 获取邀请链接
 * @param code 邀请码
 * @param options 请求选项
 */
export const getInviteLink = (code: string, options?: CustomRequestOptions) => {
  return request<{ link: string }>('/api/invite/link', {
    method: 'GET',
    params: { code },
    ...options
  })
}

/**
 * 获取邀请列表
 * @deprecated 使用 getInvitePage 替代
 * @param params 查询参数
 * @param options 请求选项
 */
export const getInvitationList = (
  params?: InvitationListParams,
  options?: CustomRequestOptions
) => {
  return request<{ list: InviteRecordItem[]; total: number }>('/api/invite/list', {
    method: 'GET',
    params,
    ...options
  })
}

/**
 * 获取邀请统计
 * @param options 请求选项
 */
export const getInvitationStats = (options?: CustomRequestOptions) => {
  return request<InvitationStats>('/api/invite/stats', {
    method: 'GET',
    ...options
  })
}

/**
 * 评价被邀请人
 * @deprecated 使用 createInviteReview 替代
 * @param data 评价信息
 * @param options 请求选项
 */
export const rateInvitee = (
  data: RateInviteeParams,
  options?: CustomRequestOptions
) => {
  return request<null>('/api/invite/rate', {
    method: 'POST',
    data,
    ...options
  })
}

// ==================== 新接口 ====================

/**
 * 我的邀请分页查询
 * @param data 查询参数
 * @param options 请求选项
 */
export const getInvitePage = (
  data?: InvitePageParams,
  options?: CustomRequestOptions
) => {
  return request<InvitePageResponse>('/mini/user/invite/page', {
    method: 'POST',
    data,
    ...options
  })
}

/**
 * 生成厨师端小程序邀请二维码
 * @param options 请求选项
 * @returns 二维码图片 base64 或 URL
 */
export const getChefInviteQrcode = (options?: CustomRequestOptions) => {
  return request<string>('/mini/user/chef/invite/qrcode', {
    method: 'GET',
    ...options
  })
}

/**
 * 创建我的邀请评价
 * @param data 评价参数
 * @param options 请求选项
 */
export const createInviteReview = (
  data: CreateInviteReviewParams,
  options?: CustomRequestOptions
) => {
  return request<boolean>('/mini/user/invite/review', {
    method: 'POST',
    data,
    ...options
  })
}
