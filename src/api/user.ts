/**
 * 用户相关接口
 */
import request from '@/utils/request'
import type { CustomRequestOptions } from '@/interceptors/request'
import type { UserInfo, BankCard } from '@/types/user'

/**
 * 更新用户信息参数
 */
export interface UpdateProfileParams {
  /** 姓名 */
  name?: string
  /** 头像 */
  avatar?: string
  /** 性别 */
  gender?: 'male' | 'female'
  /** 生日 */
  birthday?: string
  /** 地址 */
  address?: string
  /** 简介 */
  bio?: string
  /** 等级 */
  level?: string
  /** 菜系（厨师） */
  cuisine?: string[]
  /** 工作年限 */
  experience?: number
  /** 优势 */
  advantages?: string
  /** 居住证 */
  residencePermit?: string
  /** 形象照 */
  photo?: string[]
  /** 工作履历 */
  workHistory?: Array<{
    company: string
    position: string
    startDate: string
    endDate?: string
    description?: string
  }>
  /** 代表菜品（厨师） */
  dishes?: string[]
}

/**
 * 钱包信息
 */
export interface WalletInfo {
  /** 余额 */
  balance: number
  /** 本月收入 */
  monthIncome: number
  /** 累计收入 */
  totalIncome: number
  /** 累计提现 */
  totalWithdraw: number
}

/**
 * 用户收益统计信息
 */
export interface UserStats {
  /** 用户ID */
  userId?: number
  /** 可提现余额（未申请提现） */
  availableIncome: number
  /** 待结算收益（未入账） */
  pendingIncome: number
  /** 提现中金额（已申请但未完成） */
  withdrawingIncome: number
  /** 已提现总额 */
  withdrawnIncome: number
  /** 累计收益总额 */
  totalIncome: number
  /** 累计接单数量 */
  totalAcceptedOrders: number
  /** 累计完成订单数量 */
  totalCompletedOrders: number
  /** 接单完成率（百分比，保留两位小数） */
  orderCompletionRate: number
  /** 邀请用户总数 */
  inviteeTotalCount: number
  /** 邀请成功用户总数 */
  inviteeSuccessCount: number
  /** 邀请奖励总金额 */
  inviteeTotalAmount: number
  /** 邀请成功奖励金额 */
  inviteeSuccessTotalAmount: number
}

/**
 * 提现记录状态枚举
 */
export enum WithdrawStatus {
  /** 待审核 */
  PENDING = 'PENDING',
  /** 已通过 */
  APPROVED = 'APPROVED',
  /** 已驳回 */
  REJECTED = 'REJECTED',
  /** 已打款 */
  COMPLETED = 'COMPLETED',
  /** 提现失败 */
  FAILED = 'FAILED'
}

/**
 * 驳回原因枚举
 */
export enum RejectReason {
  /** 金额异常 */
  AMOUNT_ANOMALY = 'AMOUNT_ANOMALY',
  /** 流水不匹配 */
  FLOW_MISMATCH = 'FLOW_MISMATCH',
  /** 微信信息错误 */
  WECHAT_INFO_ERROR = 'WECHAT_INFO_ERROR',
  /** 其他 */
  OTHER = 'OTHER'
}

/**
 * 提现记录分页查询参数
 */
export interface WithdrawPageParams {
  /** 起始页 */
  pageNo?: number
  /** 分页大小，默认为10 */
  pageSize?: number
  /** 搜索关键字 */
  keyword?: string
  /** 开始时间 */
  beginTime?: string
  /** 结束时间 */
  endTime?: string
  /** 状态 */
  status?: WithdrawStatus
}

/**
 * 用户提现记录
 */
export interface WithdrawRecord {
  /** 提现ID */
  withdrawId: number
  /** 提现单号 */
  withdrawNo: string
  /** 提现金额 */
  amount: number
  /** 实际到账金额 */
  actualAmount: number
  /** 手续费 */
  fee: number
  /** 提现前可提现余额 */
  availableIncome: number
  /** 状态 */
  status: WithdrawStatus
  /** 状态名称 */
  statusName: string
  /** 提现支付类型 1：微信 2：银企直连 */
  payType: number
  /** 提现支付类型名称 */
  payTypeName: string
  /** 账户姓名 */
  accountName?: string
  /** 账户号（如支付宝账号） */
  accountNo?: string
  /** 人员类型 CHEF:厨师, WAITER:服务员 */
  chefType?: string
  /** 人员类型名称 */
  chefTypeName?: string
  /** 用户昵称 */
  nickName?: string
  /** 手机号 */
  phone?: string
  /** 申请理由 */
  applyReason?: string
  /** 驳回原因 */
  rejectReason?: RejectReason
  /** 驳回原因名称 */
  rejectReasonName?: string
  /** 驳回补充说明 */
  rejectRemark?: string
  /** 失败原因 */
  failReason?: string
  /** 审核备注 */
  remark?: string
  /** 复核备注 */
  reviewRemark?: string
  /** 操作人ID */
  operator?: number
  /** 操作人名称 */
  operatorName?: string
  /** 申请时间 */
  createTime: string
  /** 审核时间 */
  approveTime?: string
  /** 复核时间 */
  reviewTime?: string
  /** 完成时间 */
  completeTime?: string
  /** 更新时间 */
  modifyTime?: string
}

/**
 * 提现记录分页响应
 */
export interface WithdrawPageResponse {
  /** 分页列表 */
  result: WithdrawRecord[]
  /** 分页总条数 */
  total: number
  /** 是否为空 */
  empty?: boolean
}

/**
 * 收益来源类型枚举
 */
export enum IncomeSourceType {
  /** 邀请收益 */
  INVITE_BASIC = 'INVITE_BASIC',
  /** 订单分佣 */
  ORDER_BASIC = 'ORDER_BASIC'
}

/**
 * 收益状态枚举
 */
export enum IncomeStatus {
  /** 未发放 */
  UNPAID = 'UNPAID',
  /** 已发放 */
  PAID = 'PAID',
  /** 已取消 */
  CANCELLED = 'CANCELLED'
}

/**
 * 收益分页查询参数
 */
export interface IncomePageParams {
  /** 起始页 */
  pageNo?: number
  /** 分页大小，默认为10 */
  pageSize?: number
  /** 搜索关键字 */
  keyword?: string
  /** 开始时间 */
  beginTime?: string
  /** 结束时间 */
  endTime?: string
  /** 收益来源类型 */
  sourceType?: IncomeSourceType
  /** 状态 */
  status?: IncomeStatus
}

/**
 * 用户收益明细
 */
export interface IncomeRecord {
  /** 收益ID */
  incomeId: number
  /** 受益人ID */
  userId: number
  /** 收益金额 */
  amount: number
  /** 收益来源类型 */
  sourceType: IncomeSourceType
  /** 收益来源类型名称 */
  sourceTypeName: string
  /** 来源ID（如 invite_id 或 order_id） */
  sourceId: string
  /** 状态 */
  status: IncomeStatus
  /** 状态名称 */
  statusName: string
  /** 备注 */
  remark?: string
  /** 取消原因 */
  cancelReason?: string
  /** 创建时间 */
  createTime: string
  /** 到账时间 */
  arrivalTime?: string
}

/**
 * 收益分页响应
 */
export interface IncomePageResponse {
  /** 分页列表 */
  result: IncomeRecord[]
  /** 分页总条数 */
  total: number
  /** 是否为空 */
  empty?: boolean
}

/**
 * 交易记录
 */
export interface Transaction {
  id: string
  type: 'income' | 'withdraw'
  amount: number
  time: string
  orderNo?: string
  status: 'pending' | 'completed' | 'failed'
}

/**
 * 提现请求参数
 */
export interface WithdrawParams {
  /** 提现金额 */
  amount: number
  /** 银行卡ID */
  bankCardId: string
}

/**
 * 获取用户信息
 * @param options 请求选项
 */
export const getUserInfo = (options?: CustomRequestOptions) => {
  return request<UserInfo>('/api/user/info', {
    method: 'GET',
    ...options
  })
}

/**
 * 更新用户信息
 * @param data 用户信息
 * @param options 请求选项
 */
export const updateProfile = (
  data: UpdateProfileParams,
  options?: CustomRequestOptions
) => {
  return request<null>('/api/user/profile', {
    method: 'PUT',
    data,
    ...options
  })
}

/**
 * 获取钱包信息
 * @param options 请求选项
 */
export const getWalletInfo = (options?: CustomRequestOptions) => {
  return request<WalletInfo>('/api/user/wallet', {
    method: 'GET',
    ...options
  })
}

/**
 * 获取交易记录
 * @param params 查询参数
 * @param options 请求选项
 */
export const getTransactions = (
  params?: {
    type?: 'income' | 'withdraw' | 'all'
    pageNo?: number
    pageSize?: number
  },
  options?: CustomRequestOptions
) => {
  return request<{ list: Transaction[]; total: number }>('/api/user/transactions', {
    method: 'GET',
    params,
    ...options
  })
}

/**
 * 申请提现
 * @param data 提现信息
 * @param options 请求选项
 */
export const withdraw = (data: WithdrawParams, options?: CustomRequestOptions) => {
  return request<null>('/api/user/withdraw', {
    method: 'POST',
    data,
    ...options
  })
}

/**
 * 获取银行卡列表
 * @param options 请求选项
 */
export const getBankCards = (options?: CustomRequestOptions) => {
  return request<BankCard[]>('/api/user/bank-cards', {
    method: 'GET',
    ...options
  })
}

/**
 * 添加银行卡
 * @param data 银行卡信息
 * @param options 请求选项
 */
export const addBankCard = (
  data: Omit<BankCard, 'id' | 'isDefault'>,
  options?: CustomRequestOptions
) => {
  return request<null>('/api/user/bank-card', {
    method: 'POST',
    data,
    ...options
  })
}

/**
 * 删除银行卡
 * @param cardId 银行卡ID
 * @param options 请求选项
 */
export const deleteBankCard = (cardId: string, options?: CustomRequestOptions) => {
  return request<null>(`/api/user/bank-card/${cardId}`, {
    method: 'DELETE',
    ...options
  })
}

/**
 * 试菜试岗申请参数
 */
export interface TrialApplicationParams {
  /** 服务人员ID */
  chefId?: number
  /** 试岗类型 CHEF:厨师, WAITER:服务员 */
  chefType?: 'CHEF' | 'WAITER'
  /** 联系方式-可空 */
  contactPhone?: string
  /** 补充说明 */
  description?: string
  /** 期望试岗日期 */
  expectDate?: string
  /** 拿手菜品 */
  specialDish?: string
}

/**
 * 试菜试岗申请
 * @param data 申请信息
 * @param options 请求选项
 */
export const applyTrialExamination = (
  data: TrialApplicationParams,
  options?: CustomRequestOptions
) => {
  return request<null>('/chef_examine/apply', {
    method: 'POST',
    data,
    ...options
  })
}

/**
 * 获取当前登录用户收益统计信息
 * @param options 请求选项
 */
export const getUserStats = (options?: Omit<CustomRequestOptions, 'url' | 'method'>) => {
  return request<UserStats>('/mini/user/get_stats', {
    method: 'POST',
    ...options
  })
}

/**
 * 我的提现记录分页查询
 * @param data 查询参数
 * @param options 请求选项
 */
export const getWithdrawPage = (
  data?: WithdrawPageParams,
  options?: Omit<CustomRequestOptions, 'url' | 'method'>
) => {
  return request<WithdrawPageResponse>('/mini/user/withdraw/page', {
    method: 'POST',
    data,
    ...options
  })
}

/**
 * 我的收益分页查询
 * @param data 查询参数
 * @param options 请求选项
 */
export const getIncomePage = (
  data?: IncomePageParams,
  options?: Omit<CustomRequestOptions, 'url' | 'method'>
) => {
  return request<IncomePageResponse>('/mini/user/income/page', {
    method: 'POST',
    data,
    ...options
  })
}

/**
 * 设置提现密码请求参数
 */
export interface SetPayPasswordParams {
  /** 提现密码（MD5加密） */
  password: string
}

/**
 * 设置提现密码
 * @param data 密码参数
 * @param options 请求选项
 */
export const setPayPassword = (
  data: SetPayPasswordParams,
  options?: Omit<CustomRequestOptions, 'url' | 'method'>
) => {
  return request<boolean>('/mini/user/setting/pay/password', {
    method: 'POST',
    data,
    ...options
  })
}
