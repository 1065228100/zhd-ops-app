import { defineConfig } from 'unocss'
import presetWeapp from 'unocss-preset-weapp'
import { transformerAttributify, transformerClass } from 'unocss-preset-weapp/transformer'
import presetIcons from '@unocss/preset-icons'

export default defineConfig({
  presets: [
    // 使用小程序预设，自动处理 rem 转 rpx 和转义字符
    presetWeapp(),
    // 图标预设 - 使用 Carbon 和 MDI 图标库
    presetIcons({
      scale: 1.2,
      warn: true,
      extraProperties: {
        'display': 'inline-block',
        'vertical-align': 'middle',
      },
      // 小程序中需要将图标转为内联样式
      mode: 'mask',
      collections: {
        carbon: () => import('@iconify-json/carbon/icons.json').then(i => i.default),
        mdi: () => import('@iconify-json/mdi/icons.json').then(i => i.default),
      }
    })
  ],
  
  transformers: [
    // 处理 class 转换，解决 class="w-[100px]" 这种写法在小程序中的兼容性
    transformerClass(),
    transformerAttributify()
  ],

  // 云山掌灯主题配置
  theme: {
    // 颜色系统
    colors: {
      primary: '#3A3630',      // 云山墨棕
      secondary: '#8B7D6B',    // 掌灯茶褐
      accent: '#D4B98C',       // 鎏金点缀
      success: '#738B70',      // 竹青提示
      danger: '#946A6A',       // 烟红警示
      warning: '#D4B98C',
      info: '#8B7D6B',
      bg: '#F9F7F5',          // 月白底色
      white: '#FFFFFF',
      black: '#000000',
      text: {
        primary: '#2C2C2C',
        secondary: '#777777',
        tertiary: '#999999'
      },
      border: {
        DEFAULT: '#E8E6E3',
        light: '#F0EEEB',
        dark: '#8B7D6B'
      }
    },

    // 间距系统 (rpx单位)
    spacing: {
      '0': '0',
      'xs': '8rpx',
      'sm': '16rpx',
      'md': '32rpx',
      'lg': '48rpx',
      'xl': '64rpx',
      '2xl': '80rpx',
      '3xl': '96rpx',
      '4xl': '128rpx'
    },

    // 圆角
    borderRadius: {
      'none': '0',
      'sm': '12rpx',
      'DEFAULT': '24rpx',
      'lg': '32rpx',
      'xl': '48rpx',
      'full': '9999rpx'
    },

    // 字体大小
    fontSize: {
      'xs': ['20rpx', '28rpx'],
      'sm': ['24rpx', '32rpx'],
      'base': ['28rpx', '40rpx'],
      'lg': ['32rpx', '44rpx'],
      'xl': ['36rpx', '48rpx'],
      '2xl': ['40rpx', '56rpx'],
      '3xl': ['48rpx', '64rpx'],
      '4xl': ['56rpx', '72rpx']
    },

    // 字重
    fontWeight: {
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700'
    },

    // 行高
    lineHeight: {
      none: '1',
      tight: '1.25',
      normal: '1.5',
      relaxed: '1.75',
      loose: '2'
    },

    // 阴影
    boxShadow: {
      'sm': '0 2rpx 8rpx rgba(0, 0, 0, 0.04)',
      'DEFAULT': '0 4rpx 16rpx rgba(0, 0, 0, 0.06)',
      'md': '0 4rpx 16rpx rgba(0, 0, 0, 0.06)',
      'lg': '0 8rpx 24rpx rgba(0, 0, 0, 0.08)',
      'xl': '0 12rpx 32rpx rgba(0, 0, 0, 0.1)',
      'none': 'none'
    },

    // 过渡时间
    transitionDuration: {
      'fast': '150ms',
      'base': '300ms',
      'slow': '500ms'
    }
  },

  // 快捷方式
  shortcuts: {
    // ===== 布局 =====
    'flex-center': 'flex items-center justify-center',
    'flex-between': 'flex items-center justify-between',
    'flex-start': 'flex items-center justify-start',
    'flex-end': 'flex items-center justify-end',
    'flex-col-center': 'flex flex-col items-center justify-center',
    'flex-col-between': 'flex flex-col items-center justify-between',

    // ===== 按钮 =====
    'btn': 'px-md py-sm rounded text-center transition-base',
    'btn-primary': 'btn bg-primary text-white',
    'btn-secondary': 'btn bg-secondary text-white',
    'btn-accent': 'btn bg-accent text-white',
    'btn-success': 'btn bg-success text-white',
    'btn-danger': 'btn bg-danger text-white',
    'btn-outline': 'btn border-2 border-primary text-primary bg-transparent',
    'btn-ghost': 'btn text-primary bg-transparent hover:bg-bg',
    'btn-sm': 'px-sm py-xs text-sm',
    'btn-lg': 'px-lg py-md text-lg',

    // ===== 卡片 =====
    'card': 'bg-white rounded p-md shadow',
    'card-sm': 'bg-white rounded-sm p-sm shadow-sm',
    'card-lg': 'bg-white rounded-lg p-lg shadow-lg',
    'card-header': 'text-lg font-bold text-primary mb-sm',
    'card-body': 'text-text-secondary',
    'card-footer': 'mt-md pt-md border-t border-border',

    // ===== 输入框 =====
    'input': 'w-full px-md py-sm rounded border border-border bg-white text-text-primary',
    'input-error': 'input border-danger',
    'input-disabled': 'input bg-gray-100 cursor-not-allowed',

    // ===== 文本 =====
    'text-ellipsis': 'overflow-hidden whitespace-nowrap text-overflow-ellipsis',
    'text-ellipsis-2': 'overflow-hidden line-clamp-2',
    'text-ellipsis-3': 'overflow-hidden line-clamp-3',

    // ===== 徽章 =====
    'badge': 'inline-flex items-center px-sm py-xs rounded-sm text-xs font-medium',
    'badge-primary': 'badge bg-primary text-white',
    'badge-success': 'badge bg-success text-white',
    'badge-danger': 'badge bg-danger text-white',
    'badge-warning': 'badge bg-accent text-white',

    // ===== 头像 =====
    'avatar': 'rounded-full object-cover',
    'avatar-sm': 'avatar w-64rpx h-64rpx',
    'avatar-md': 'avatar w-80rpx h-80rpx',
    'avatar-lg': 'avatar w-120rpx h-120rpx',
    'avatar-xl': 'avatar w-160rpx h-160rpx',

    // ===== 分割线 =====
    'divider': 'border-b border-border',
    'divider-vertical': 'border-r border-border',

    // ===== 容器 =====
    'container': 'w-full mx-auto px-md',
    'page': 'min-h-screen bg-bg p-md',

    // ===== 动画 =====
    'fade-in': 'animate-fade-in',
    'slide-up': 'animate-slide-up',
    'bounce': 'animate-bounce'
  },

  // 安全列表（始终生成这些类）
  safelist: [
    'text-primary',
    'text-secondary',
    'text-accent',
    'text-success',
    'text-danger',
    'bg-primary',
    'bg-secondary',
    'bg-accent',
    'bg-success',
    'bg-danger',
    'border-primary',
    'border-secondary',
    'border-accent',
    'border-success',
    'border-danger',
    // 图标 safelist - 确保图标类被正确生成
    // Tab 栏图标
    'i-carbon-home',
    'i-carbon-restaurant',
    'i-carbon-user-avatar',
    // 功能图标
    'i-carbon-document',
    'i-carbon-location',
    'i-carbon-calendar',
    'i-carbon-phone',
    'i-carbon-gift',
    'i-carbon-star',
    'i-carbon-money',
    'i-carbon-notification',
    'i-carbon-settings',
    'i-carbon-help',
    'i-carbon-information',
    'i-carbon-trash-can',
    'i-carbon-edit',
    'i-carbon-locked',
    'i-carbon-shield-checkmark',
    'i-carbon-user',
    'i-carbon-chat',
    'i-carbon-renew',
    'i-carbon-checkmark',
    'i-carbon-close',
    'i-carbon-warning',
    'i-carbon-arrow-right',
    'i-carbon-mail-all',
    'i-carbon-user-multiple',
    'i-carbon-badge',
    'i-carbon-password',
    'i-carbon-catalog',
    'i-carbon-restaurant-fine',
    'i-carbon-user-service',
    'i-carbon-chef-hat',
    'i-mdi-chef-hat',
    'i-mdi-room-service',
    'i-mdi-hand-wave',
    'i-carbon-target',
    'i-carbon-wallet',
  ],

  // 规则（自定义工具类）
  rules: [
    // 安全区域
    ['safe-area-top', { 'padding-top': 'env(safe-area-inset-top)' }],
    ['safe-area-bottom', { 'padding-bottom': 'env(safe-area-inset-bottom)' }],

    // 1px 边框
    ['border-hairline', { 'border-width': '1rpx' }],

    // 固定宽高比
    [/^aspect-(\d+)\/(\d+)$/, ([, w, h]) => ({
      'aspect-ratio': `${w}/${h}`
    })]
  ]
})
