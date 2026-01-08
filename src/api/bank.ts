/**
 * 银行卡相关接口
 */
import request from '@/utils/request'
import type { CustomRequestOptions } from '@/interceptors/request'

// ==================== 类型定义 ====================

/**
 * 银行信息
 */
export interface BankInfo {
  /** 银行名称 */
  bankName: string
  /** 银行行别 */
  branchLevel: number
}

/**
 * 银行支行信息
 */
export interface BankBranchInfo {
  /** 开户行号 */
  branchCode: string
  /** 开户行名称 */
  branchName: string
}

/**
 * 用户绑定的银行卡信息
 */
export interface BankCardInfo {
  /** 主键 */
  cardId: number
  /** 银行名称 */
  bankName: string
  /** 银行卡号 */
  bankCardNo: string
  /** 银行卡号掩码 */
  bankCardNoMask: string
  /** 开户行支行名称 */
  bankBranchName: string
  /** 开户行支行编号 */
  bankBranchNo: string
}

/**
 * 查询银行开户行列表参数
 */
export interface BankBranchQueryParams {
  /** 银行名称 */
  bankName?: string
  /** 银行行别（必填） */
  branchLevel: number
  /** 搜索关键字 */
  key?: string
}

/**
 * 绑定银行卡参数
 */
export interface BankBindParams {
  /** 银行卡号 */
  bankCardNo: string
  /** 银行名称 */
  bankName: string
  /** 银行支行号 */
  branchCode: string
  /** 银行支行名称 */
  branchName: string
}

/**
 * 提现支付类型枚举
 */
export enum WithdrawPayType {
  /** 微信 */
  WECHAT = 1,
  /** 银企直连（银行卡） */
  BANK = 2
}

/**
 * 提现申请参数
 */
export interface WithdrawCreateParams {
  /** 提现金额 */
  amount: number
  /** 提现支付类型 | 1：微信 2：银企直连 */
  payType: WithdrawPayType
  /** 银行卡ID（payType=2时必填） */
  cardId?: number
  /** 微信临时凭证（payType=1时可能需要） */
  code?: string
  /** 提现密码 */
  password?: string
  /** 申请理由 */
  applyReason?: string
  /** 提现支付编号 */
  payNo?: string
}

// ==================== API 函数 ====================

/**
 * 查询银行列表
 * @param key 搜索关键字（可选）
 * @param options 请求选项
 */
export const getBankList = (key?: string, options?: CustomRequestOptions) => {
  return request<BankInfo[]>('/api/bank/list', {
    method: 'GET',
    params: key ? { key } : undefined,
    ...options
  })
}

/**
 * 查询银行开户行列表
 * @param data 查询参数
 * @param options 请求选项
 */
export const getBankBranchList = (
  data: BankBranchQueryParams,
  options?: CustomRequestOptions
) => {
  return request<BankBranchInfo[]>('/api/bank/branch/list', {
    method: 'POST',
    data,
    ...options
  })
}

/**
 * 查询用户绑定的银行卡列表
 * @param options 请求选项
 */
export const getBankCardList = (options?: CustomRequestOptions) => {
  return request<BankCardInfo[]>('/api/bank/card/list', {
    method: 'GET',
    ...options
  })
}

/**
 * 绑定银行卡
 * @param data 银行卡信息
 * @param options 请求选项
 */
export const bindBankCard = (
  data: BankBindParams,
  options?: CustomRequestOptions
) => {
  return request<boolean>('/api/bank/card/bind', {
    method: 'POST',
    data,
    ...options
  })
}

/**
 * 解绑银行卡
 * @param cardId 银行卡ID
 * @param options 请求选项
 */
export const unbindBankCard = (
  cardId: number,
  options?: CustomRequestOptions
) => {
  return request<boolean>('/api/bank/card/unbind', {
    method: 'POST',
    params: { cardId },
    ...options
  })
}

/**
 * 提交提现申请
 * @param data 提现参数
 * @param options 请求选项
 */
export const createWithdraw = (
  data: WithdrawCreateParams,
  options?: CustomRequestOptions
) => {
  return request<boolean>('/mini/user/withdraw/create', {
    method: 'POST',
    data,
    ...options
  })
}
