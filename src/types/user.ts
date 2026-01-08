// 用户相关类型定义

export type UserRole = 'chef' | 'server'
export type UserLevel = 'V1' | 'V2' | 'V3' | 'V4' | 'V5'
export type UserStatus = 'pending' | 'approved' | 'rejected'

export interface UserInfo {
  id: string
  phone: string
  realName?: string
  idCard?: string
  avatar?: string
  role?: UserRole
  status?: UserStatus
  profileCompleted: boolean
  level: UserLevel
  levelScore: number
  rating: number
  completionRate: number
  trialScore: number
  successfulInvites: number
  bio?: string
  skills?: string[]
  experience?: number
  certImages?: string[]
  bankCards?: BankCard[]
  createdAt?: string
  updatedAt?: string
}

export interface BankCard {
  id: string
  bankName: string
  cardNumber: string
  holderName: string
  phone?: string
  isDefault: boolean
}

export interface LoginParams {
  phone: string
  code: string
}

export interface LoginResponse {
  token: string
  userInfo: UserInfo
}
