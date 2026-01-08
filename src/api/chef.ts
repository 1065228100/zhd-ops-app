/**
 * 厨师/服务员注册相关接口
 */
import request from '@/utils/request'
import type { CustomRequestOptions } from '@/interceptors/request'

// ==================== 枚举类型 ====================

/**
 * 性别枚举
 */
export enum Gender {
  /** 男 */
  MALE = 'MALE',
  /** 女 */
  FEMALE = 'FEMALE'
}

/**
 * 人员类型枚举
 */
export enum ChefType {
  /** 厨师 */
  CHEF = 'CHEF',
  /** 服务员 */
  WAITER = 'WAITER'
}

/**
 * 厨师等级枚举
 */
export enum ChefLevel {
  /** 初级厨师 */
  JUNIOR = 'JUNIOR',
  /** 中级厨师 */
  MID_LEVEL = 'MID_LEVEL',
  /** 高级厨师 */
  SENIOR = 'SENIOR',
  /** 特级厨师 */
  MASTER = 'MASTER'
}

/**
 * 服务经验枚举
 */
export enum ServiceExperience {
  /** 1年以下 */
  LESS_1_YEAR = 'LESS_1_YEAR',
  /** 1-3年 */
  YEAR_1_3 = '1_3_YEAR',
  /** 3-5年 */
  YEAR_3_5 = '3_5_YEAR',
  /** 5年以上 */
  OVER_5_YEAR = 'OVER_5_YEAR'
}

/**
 * 擅长菜系枚举
 */
export enum SpecialtyCuisine {
  /** 川菜 */
  SICHUAN = 'SICHUAN',
  /** 粤菜 */
  CANTON = 'CANTON',
  /** 鲁菜 */
  LU = 'LU',
  /** 苏菜 */
  SU = 'SU',
  /** 浙菜 */
  ZHE = 'ZHE',
  /** 闽菜 */
  MIN = 'MIN',
  /** 湘菜 */
  XIANG = 'XIANG',
  /** 徽菜 */
  HUI = 'HUI',
  /** 西餐 */
  WESTERN = 'WESTERN',
  /** 日料 */
  JAPANESE = 'JAPANESE'
}

// ==================== 枚举显示名称映射 ====================

/** 性别显示名称映射 */
export const GenderLabels: Record<Gender, string> = {
  [Gender.MALE]: '男',
  [Gender.FEMALE]: '女'
}

/** 人员类型显示名称映射 */
export const ChefTypeLabels: Record<ChefType, string> = {
  [ChefType.CHEF]: '厨师',
  [ChefType.WAITER]: '服务员'
}

/** 厨师等级显示名称映射 */
export const ChefLevelLabels: Record<ChefLevel, string> = {
  [ChefLevel.JUNIOR]: '初级厨师',
  [ChefLevel.MID_LEVEL]: '中级厨师',
  [ChefLevel.SENIOR]: '高级厨师',
  [ChefLevel.MASTER]: '特级厨师'
}

/** 服务经验显示名称映射 */
export const ServiceExperienceLabels: Record<ServiceExperience, string> = {
  [ServiceExperience.LESS_1_YEAR]: '1年以下',
  [ServiceExperience.YEAR_1_3]: '1-3年',
  [ServiceExperience.YEAR_3_5]: '3-5年',
  [ServiceExperience.OVER_5_YEAR]: '5年以上'
}

/** 擅长菜系显示名称映射 */
export const SpecialtyCuisineLabels: Record<SpecialtyCuisine, string> = {
  [SpecialtyCuisine.SICHUAN]: '川菜',
  [SpecialtyCuisine.CANTON]: '粤菜',
  [SpecialtyCuisine.LU]: '鲁菜',
  [SpecialtyCuisine.SU]: '苏菜',
  [SpecialtyCuisine.ZHE]: '浙菜',
  [SpecialtyCuisine.MIN]: '闽菜',
  [SpecialtyCuisine.XIANG]: '湘菜',
  [SpecialtyCuisine.HUI]: '徽菜',
  [SpecialtyCuisine.WESTERN]: '西餐',
  [SpecialtyCuisine.JAPANESE]: '日料'
}

// ==================== 枚举选项列表（用于下拉选择） ====================

/** 性别选项列表 */
export const GenderOptions = Object.entries(GenderLabels).map(([value, label]) => ({
  label,
  value
}))

/** 人员类型选项列表 */
export const ChefTypeOptions = Object.entries(ChefTypeLabels).map(([value, label]) => ({
  label,
  value
}))

/** 厨师等级选项列表 */
export const ChefLevelOptions = Object.entries(ChefLevelLabels).map(([value, label]) => ({
  label,
  value
}))

/** 服务经验选项列表 */
export const ServiceExperienceOptions = Object.entries(ServiceExperienceLabels).map(
  ([value, label]) => ({
    label,
    value
  })
)

/** 擅长菜系选项列表 */
export const SpecialtyCuisineOptions = Object.entries(SpecialtyCuisineLabels).map(
  ([value, label]) => ({
    label,
    value
  })
)

// ==================== 类型定义 ====================

/**
 * 微信小程序登录响应
 */
export interface ChefLoginResponse {
  /** 头像 */
  avatar?: string
  /** 错误码 */
  errcode?: number
  /** 错误信息 */
  errmsg?: string
  /** 是否管理员 */
  isAdmin?: boolean
  /** 是否登录成功 */
  isSuccess?: boolean
  /** 用户昵称 */
  nickName?: string
  /** 微信用户openid */
  openid?: string
  /** 微信用户手机号 */
  phone?: string
  /** 微信用户sessionKey */
  session_key?: string
  /** 第三方用户ID */
  thirdUserId?: number
  /** 服务Token */
  token?: string
  /** 微信用户unionid */
  unionid?: string
  /** 用户ID */
  userId?: number
}

/**
 * 绑定手机号请求参数
 */
export interface BindPhoneParams {
  /** 头像 */
  avatar?: string
  /** 授权code */
  code?: string
  /** 用户昵称 */
  nickName?: string
  /** 第三方用户ID */
  thirdUserId?: number
}

/**
 * 绑定手机号响应
 */
export interface BindPhoneResponse {
  /** 头像 */
  avatar?: string
  /** 邀请码 */
  inviteCode?: string
  /** 是否管理员 */
  isAdmin?: boolean
  /** 用户昵称 */
  nickName?: string
  /** 微信openId */
  openId?: string
  /** 手机号 */
  phone?: string
  /** 用户姓名 */
  realName?: string
  /** 第三方用户ID */
  thirdUserId?: number
  /** 服务Token */
  token?: string
  /** 微信unionId */
  unionId?: string
  /** 用户ID */
  userId?: number
  /** 是否已认证(0：未认证，1：已认证) */
  verified?: number
}

/**
 * 用户实名认证信息
 */
export interface UserAuthResponse {
  /** 生日 */
  birthday?: string
  /** 性别 MALE:男, FEMALE:女 */
  gender?: string
  /** 身份证国徽面 */
  idCardBackUrl?: string
  /** 身份证人像面 */
  idCardFrontUrl?: string
  /** 身份证号 */
  idCardNo?: string
  /** 姓名 */
  name?: string
}

/**
 * 获取当前登录用户信息响应
 */
export interface CurrentUserResponse {
  /** 头像 */
  avatar?: string
  /** 厨师/服务员信息，为空表示未注册成厨师或服务员 */
  chef?: ChefResponse
  /** 邀请码 */
  inviteCode?: string
  /** 是否管理员 */
  isAdmin?: boolean
  /** 用户昵称 */
  nickName?: string
  /** 微信openId */
  openId?: string
  /** 手机号 */
  phone?: string
  /** 用户姓名 */
  realName?: string
  /** 微信unionId */
  unionId?: string
  /** 用户实名认证信息 */
  userAuth?: UserAuthResponse
  /** 用户ID */
  userId?: number
  /** 是否已认证(0：未认证，1：已认证) */
  verified?: number
}

/**
 * 身份证OCR识别请求参数
 */
export interface IdCardOcrParams {
  /** 身份证正面照（人像面） */
  frontPicture?: string
  /** 身份证背面照（国徽面） */
  backPicture?: string
}

/**
 * 身份证OCR识别响应
 */
export interface IdCardOcrResponse {
  /** 生日 */
  birthday?: string
  /** 业务ID */
  bizId?: number
  /** 性别 MALE:男, FEMALE:女 */
  gender?: string
  /** 识别失败原因 */
  msg?: string
  /** 姓名 */
  name?: string
  /** 身份证号 */
  number?: string
  /** 识别状态（0：失败，1：成功） */
  status?: number
}

/**
 * 活体识别请求参数
 */
export interface LivePersonAuditParams {
  /** 业务ID */
  bizId?: number
  /** token */
  token?: string
}

/**
 * 活体识别响应
 */
export interface LivePersonAuditResponse {
  /** 业务ID */
  bizId?: number
  /** 识别失败原因 */
  msg?: string
  /** 姓名 */
  name?: string
  /** 身份证号 */
  number?: string
  /** 识别状态（0：失败，1：成功） */
  status?: number
}

/**
 * 厨师工作履历
 */
export interface ChefWorkExperience {
  /** 厨师ID */
  chefId?: number
  /** 结束时间（格式：yyyy-MM），null表示至今 */
  endTime?: string
  /** 工作履历ID */
  experienceId?: number
  /** 职位/岗位名称 */
  position?: string
  /** 开始时间（格式：yyyy-MM） */
  startTime?: string
  /** 工作单位 */
  workUnit?: string
}

/**
 * 厨师擅长菜系响应体
 */
export interface SpecialtyCuisineResponse {
  /** 菜系名 */
  name?: string
  /** 菜系值 */
  value?: string
}

/**
 * 账号状态枚举
 */
export enum AccountStatus {
  /** 初始状态 */
  INITIAL = 'INITIAL',
  /** 正常 */
  NORMAL = 'NORMAL',
  /** 暂停接单 */
  SUSPENDED = 'SUSPENDED',
  /** 永久封禁 */
  BANNED = 'BANNED'
}

/**
 * 厨师状态枚举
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
 * 厨师/服务员信息响应体
 */
export interface ChefResponse {
  /** 账号状态 INITIAL:初始状态, NORMAL:正常, SUSPENDED:暂停接单, BANNED:永久封禁 */
  accountStatus?: string
  /** 详细地址 */
  address?: string
  /** 年龄 */
  age?: number
  /** 考核评语 */
  assessmentComment?: string
  /** 形象照图 */
  avatarPhotoUrl?: string
  /** 生日 */
  birthday?: string
  /** 厨师证 */
  chefCertificateUrl?: string
  /** 个人优势 */
  chefDesc?: string
  /** 厨师ID */
  chefId?: number
  /** 厨师等级 JUNIOR:初级厨师, MID_LEVEL:中级厨师, SENIOR:高级厨师, MASTER:特级厨师 */
  chefLevel?: string
  /** 厨师等级名称 */
  chefLevelName?: string
  /** 厨师名称 */
  chefName?: string
  /** 厨师费用 */
  chefPrice?: number
  /** 厨师摘要（简短介绍） */
  chefSummary?: string
  /** 人员类型 CHEF:厨师, WAITER:服务员 */
  chefType?: string
  /** 人员类型名称 */
  chefTypeName?: string
  /** 市地区ID */
  cityId?: number
  /** 市地区名称 */
  cityName?: string
  /** 综合评分 */
  comprehensiveScore?: number
  /** 联系方式 */
  contactPhone?: string
  /** 区县ID */
  countyId?: number
  /** 区县名称 */
  countyName?: string
  /** 注册时间 */
  createTime?: string
  /** 菜品展示图列表 */
  dishPhotos?: string[]
  /** 性别 MALE:男, FEMALE:女 */
  gender?: string
  /** 健康证 */
  healthCertificateUrl?: string
  /** 身份证国徽面 */
  idCardBackUrl?: string
  /** 身份证人像面 */
  idCardFrontUrl?: string
  /** 身份证号 */
  idCardNo?: string
  /** 省地区ID */
  provinceId?: number
  /** 省地区名称 */
  provinceName?: string
  /** 居住证 */
  residencePermitUrl?: string
  /** 分值 */
  score?: number
  /** 分值表图片URL */
  scoreTableUrl?: string
  /** 服务经验 LESS_1_YEAR:1年以下, 1_3_YEAR:1-3年, 3_5_YEAR:3-5年, OVER_5_YEAR:5年以上 */
  serviceExperience?: string
  /** 服务经验名称 */
  serviceExperienceName?: string
  /** 擅长菜系 */
  specialtyCuisine?: string[]
  /** 擅长菜系列表 */
  specialtyCuisineResponseList?: SpecialtyCuisineResponse[]
  /** 厨师状态 PENDING_REVIEW:待审核, REVIEW_REJECTED:审核不通过, PENDING_ASSESSMENT:待考核, ASSESSMENT_PASSED:考核通过, ASSESSMENT_FAILED:考核不通过 */
  status?: string
  /** 用户等级 V1,V2,V3,V4,V5 */
  userLevel?: string
  /** 工作履历列表 */
  workExperienceList?: ChefWorkExperience[]
  /** 从业年限（年） */
  workYears?: number
}

/**
 * 厨师/服务员注册请求参数
 */
export interface ChefCreateParams {
  /** 详细地址 */
  address?: string
  /** 年龄 */
  age: number
  /** 形象照图 */
  avatarPhotoUrl?: string
  /** 生日 */
  birthday?: string
  /** 厨师证 */
  chefCertificateUrl?: string
  /** 个人优势 */
  chefDesc?: string
  /** 厨师等级 */
  chefLevel?: ChefLevel | string
  /** 厨师名称 */
  chefName: string
  /** 厨师摘要（简短介绍） */
  chefSummary?: string
  /** 人员类型 CHEF:厨师, WAITER:服务员 */
  chefType?: ChefType | string
  /** 市地区ID */
  cityId?: number
  /** 市地区名称 */
  cityName?: string
  /** 联系方式 */
  contactPhone: string
  /** 区县ID */
  countyId?: number
  /** 区县名称 */
  countyName?: string
  /** 菜品展示图列表 */
  dishPhotos?: string[]
  /** 性别 MALE:男, FEMALE:女 */
  gender: Gender | string
  /** 健康证 */
  healthCertificateUrl?: string
  /** 身份证国徽面 */
  idCardBackUrl?: string
  /** 身份证人像面 */
  idCardFrontUrl?: string
  /** 身份证号 */
  idCardNo: string
  /** 邀请码 */
  invitationCode?: string
  /** 省地区ID */
  provinceId?: number
  /** 省地区名称 */
  provinceName?: string
  /** 居住证 */
  residencePermitUrl?: string
  /** 服务经验 */
  serviceExperience?: ServiceExperience | string
  /** 服务经验名称 */
  serviceExperienceName?: string
  /** 厨师擅长菜系 */
  specialtyCuisine?: (SpecialtyCuisine | string)[]
  /** 追踪ID */
  traceId?: string
  /** 工作履历列表 */
  workExperienceList?: ChefWorkExperience[]
  /** 从业年限（年） */
  workYears?: number
}

/**
 * 厨师/服务员编辑请求参数
 */
export interface ChefModifyParams {
  /** 厨师ID（必填） */
  chefId: number
  /** 厨师名称（必填） */
  chefName: string
  /** 联系方式（必填） */
  contactPhone: string
  /** 性别 MALE:男, FEMALE:女（必填） */
  gender: Gender | string
  /** 身份证号（必填） */
  idCardNo: string
  /** 年龄（必填） */
  age: number
  /** 详细地址 */
  address?: string
  /** 形象照图 */
  avatarPhotoUrl?: string
  /** 生日 */
  birthday?: string
  /** 厨师证 */
  chefCertificateUrl?: string
  /** 个人优势 */
  chefDesc?: string
  /** 厨师等级 */
  chefLevel?: ChefLevel | string
  /** 厨师摘要（简短介绍） */
  chefSummary?: string
  /** 人员类型 CHEF:厨师, WAITER:服务员 */
  chefType?: ChefType | string
  /** 市地区ID */
  cityId?: number
  /** 市地区名称 */
  cityName?: string
  /** 区县ID */
  countyId?: number
  /** 区县名称 */
  countyName?: string
  /** 菜品展示图列表 */
  dishPhotos?: string[]
  /** 健康证 */
  healthCertificateUrl?: string
  /** 身份证国徽面 */
  idCardBackUrl?: string
  /** 身份证人像面 */
  idCardFrontUrl?: string
  /** 邀请码 */
  invitationCode?: string
  /** 省地区ID */
  provinceId?: number
  /** 省地区名称 */
  provinceName?: string
  /** 居住证 */
  residencePermitUrl?: string
  /** 服务经验 */
  serviceExperience?: ServiceExperience | string
  /** 服务经验名称 */
  serviceExperienceName?: string
  /** 厨师擅长菜系 */
  specialtyCuisine?: (SpecialtyCuisine | string)[]
  /** 追踪ID */
  traceId?: string
  /** 工作履历列表 */
  workExperienceList?: ChefWorkExperience[]
  /** 从业年限（年） */
  workYears?: number
}

// ==================== API 函数 ====================

/**
 * 厨师端微信小程序登录
 * @param code 微信登录code
 * @param options 请求选项
 */
export const chefLogin = (code: string, options?: CustomRequestOptions) => {
  return request<ChefLoginResponse>('/system/chef/login', {
    method: 'POST',
    params: { code },
    ...options
  })
}

/**
 * 厨师端微信小程序获取手机号并绑定
 * @param data 绑定参数
 * @param options 请求选项
 */
export const chefBindPhone = (
  data: BindPhoneParams,
  options?: CustomRequestOptions
) => {
  return request<BindPhoneResponse>('/system/chef/bind_phone', {
    method: 'POST',
    data,
    ...options
  })
}

/**
 * 检查当前登录用户是否已经注册厨师/服务员
 * @param options 请求选项
 * @returns true表示已注册，false表示未注册
 */
export const checkChefUser = (options?: CustomRequestOptions) => {
  return request<boolean>('/chef/check/user', {
    method: 'GET',
    ...options
  })
}

/**
 * 身份证OCR识别
 * @param data 身份证照片参数
 * @param options 请求选项
 */
export const idCardOcr = (
  data: IdCardOcrParams,
  options?: CustomRequestOptions
) => {
  return request<IdCardOcrResponse>('/mini/user/id_card/ocr', {
    method: 'POST',
    data,
    ...options
  })
}

/**
 * 活体识别
 * @param data 活体识别参数
 * @param options 请求选项
 */
export const livePersonAudit = (
  data: LivePersonAuditParams,
  options?: CustomRequestOptions
) => {
  return request<LivePersonAuditResponse>('/mini/user/live_person/audit', {
    method: 'POST',
    data,
    ...options
  })
}

/**
 * 厨师/服务员注册
 * @param data 注册信息
 * @param options 请求选项
 */
export const createChef = (
  data: ChefCreateParams,
  options?: CustomRequestOptions
) => {
  return request<boolean>('/chef/create', {
    method: 'POST',
    data,
    ...options
  })
}

/**
 * 编辑厨师/服务员资料
 * @param data 编辑信息
 * @param options 请求选项
 */
export const modifyChef = (
  data: ChefModifyParams,
  options?: CustomRequestOptions
) => {
  return request<boolean>('/chef/modify', {
    method: 'POST',
    data,
    ...options
  })
}

/**
 * 获取当前登录用户信息
 * @param options 请求选项
 */
export const getCurrentUser = (options?: CustomRequestOptions) => {
  return request<CurrentUserResponse>('/mini/user/get', {
    method: 'POST',
    ...options
  })
}
