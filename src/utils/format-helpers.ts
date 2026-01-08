/**
 * 格式化辅助函数
 */

/**
 * 格式化金额
 */
export function formatMoney(amount: number, decimals: number = 2): string {
  return Number(amount).toFixed(decimals)
}

/**
 * 格式化手机号（隐藏中间4位）
 */
export function formatPhone(phone?: string): string {
  if (!phone) return ''
  return phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
}

/**
 * 获取等级颜色
 */
export function getLevelColor(level?: string): string {
  const colorMap: Record<string, string> = {
    V1: '#999999',
    V2: '#10aeff',
    V3: '#07c160',
    V4: '#ff6b35',
    V5: '#fa5151'
  }
  return colorMap[level || 'V1'] || '#999999'
}
