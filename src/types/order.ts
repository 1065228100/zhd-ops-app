/**
 * 订单相关类型定义
 */

// 订单状态
export type OrderStatus =
  | 'pending' // 待接单
  | 'accepted' // 已接单
  | 'in_progress' // 服务中
  | 'completed' // 已完成
  | 'pending_settlement' // 待结算
  | 'settled' // 已结算
  | 'cancelled' // 已取消

// 审核状态
export type AuditStatus = 'pending' | 'approved' | 'rejected'

// 联系人信息
export interface Contact {
  name: string
  phone: string
}

// 评价信息
export interface Rating {
  stars: number
  comment: string
}

// 订单信息
export interface Order {
  id: string
  banquetType: string // 宴会类型
  date: string // 日期
  time: string // 时间
  location: string // 地点
  latitude?: number // 纬度
  longitude?: number // 经度
  guests: number // 人数
  dishCount?: number // 菜品数量
  fee: number // 服务报酬
  serverFee?: number // 服务员报酬(如果单独设置)
  chefFee?: number // 帮厨报酬
  headChefFee?: number // 主厨报酬
  image?: string // 订单图片
  status: OrderStatus
  type: 'chef' | 'server' // 订单类型
  headChefRequired?: number // 需要主厨人数
  chefRequired?: number // 需要帮厨人数
  serverRequired?: number // 需要服务员人数
  chefSkills?: string[] // 厨师技能要求
  serverSkills?: string[] // 服务员技能要求
  menu?: string[] // 菜单列表
  requirements?: string // 特殊要求
  ingredients?: string // 食材配送说明
  contact?: Contact // 联系方式
  auditStatus?: AuditStatus // 审核状态
  settledAt?: string // 结算时间
  rating?: Rating // 评价
}

// 订单统计
export interface OrderStats {
  today: number // 今日订单
  pending: number // 待接单
  inProgress: number // 进行中
  unread: number // 未读消息
}

// 订单筛选参数
export interface OrderFilter {
  status?: OrderStatus
  startDate?: string
  endDate?: string
  keyword?: string
}
