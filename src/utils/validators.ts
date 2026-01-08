// 表单验证工具

export const validators = {
  // 验证手机号
  phone(value: string): boolean {
    const pattern = /^1[3-9]\d{9}$/
    return pattern.test(value)
  },

  // 验证身份证号
  idCard(value: string): boolean {
    const pattern = /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/
    return pattern.test(value)
  },

  // 验证验证码
  code(value: string): boolean {
    const pattern = /^\d{6}$/
    return pattern.test(value)
  },

  // 验证非空
  required(value: any): boolean {
    if (typeof value === 'string') {
      return value.trim().length > 0
    }
    return value !== null && value !== undefined
  },

  // 验证最小长度
  minLength(value: string, min: number): boolean {
    return value.length >= min
  },

  // 验证最大长度
  maxLength(value: string, max: number): boolean {
    return value.length <= max
  },

  // 验证邮箱
  email(value: string): boolean {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return pattern.test(value)
  },

  // 验证数字
  number(value: any): boolean {
    return !isNaN(parseFloat(value)) && isFinite(value)
  },

  // 验证整数
  integer(value: any): boolean {
    return Number.isInteger(Number(value))
  },

  // 验证范围
  range(value: any, min: number, max: number): boolean {
    const num = Number(value)
    return num >= min && num <= max
  }
}

// 验证规则类型
export interface ValidationRule {
  validator: (value: any) => boolean
  message: string
}

// 验证结果类型
export interface ValidationResult {
  valid: boolean
  message: string
}

// 表单验证规则
export const rules = {
  phone: [
    { validator: validators.required, message: '请输入手机号' },
    { validator: validators.phone, message: '请输入正确的手机号' }
  ],
  code: [
    { validator: validators.required, message: '请输入验证码' },
    { validator: validators.code, message: '请输入6位数字验证码' }
  ],
  idCard: [
    { validator: validators.required, message: '请输入身份证号' },
    { validator: validators.idCard, message: '请输入正确的身份证号' }
  ],
  name: [
    { validator: validators.required, message: '请输入姓名' },
    { validator: (v: string) => validators.minLength(v, 2), message: '姓名至少2个字符' }
  ]
}

// 执行验证
export function validate(value: any, ruleList: ValidationRule[]): ValidationResult {
  for (const rule of ruleList) {
    if (!rule.validator(value)) {
      return {
        valid: false,
        message: rule.message
      }
    }
  }
  return {
    valid: true,
    message: ''
  }
}

// 便捷验证方法
export function isPhoneNumber(phone: string): boolean {
  return validators.phone(phone)
}

export function isIdCard(idCard: string): boolean {
  return validators.idCard(idCard)
}

export function isVerificationCode(code: string): boolean {
  return validators.code(code)
}
