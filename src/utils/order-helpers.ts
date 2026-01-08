import type { OrderStatus, AuditStatus } from '@/types/order'

/**
 * 获取订单状态文本
 */
export function getOrderStatusText(status: OrderStatus): string {
  const statusMap: Record<OrderStatus, string> = {
    pending: '待接单',
    accepted: '已接单',
    in_progress: '服务中',
    completed: '已完成',
    pending_settlement: '待结算',
    settled: '已结算',
    cancelled: '已取消'
  }
  return statusMap[status] || status
}

/**
 * 获取订单状态颜色类型
 */
export function getOrderStatusColor(status: OrderStatus): string {
  const colorMap: Record<OrderStatus, string> = {
    pending: 'warning',
    accepted: 'info',
    in_progress: 'primary',
    completed: 'success',
    pending_settlement: 'warning',
    settled: 'success',
    cancelled: 'danger'
  }
  return colorMap[status] || 'info'
}

/**
 * 获取订单状态描述
 */
export function getOrderStatusDescription(status: OrderStatus): string {
  const descriptions: Record<OrderStatus, string> = {
    pending: '订单待接单,请尽快确认',
    accepted: '订单已接单,请按时到达服务地点',
    in_progress: '服务进行中,请保持专业服务态度',
    completed: '订单已完成,感谢您的优质服务',
    pending_settlement: '订单已完成,结算审核中',
    settled: '订单已结算,资金已入账',
    cancelled: '订单已取消'
  }
  return descriptions[status] || ''
}

/**
 * 获取审核状态文本
 */
export function getAuditStatusText(status: AuditStatus): string {
  const map: Record<AuditStatus, string> = {
    pending: '审核中',
    approved: '已通过',
    rejected: '已拒绝'
  }
  return map[status] || status
}

/**
 * 格式化金额
 */
export function formatFee(fee: number): string {
  return `¥${fee.toFixed(2)}`
}

/**
 * 格式化日期时间
 */
export function formatDateTime(date: string, time: string): string {
  return `${date} ${time}`
}
