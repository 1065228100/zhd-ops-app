<script setup lang="ts">
import { onLaunch, onShow, onHide } from '@dcloudio/uni-app'
import { useUserStore } from '@/stores/user'
import { requestInterceptor } from '@/interceptors/request'

onLaunch(() => {
  console.log('App Launch')

  // 安装请求拦截器
  requestInterceptor.install()

  // 初始化用户状态
  const userStore = useUserStore()
  userStore.initUser()

  // 设置路由拦截器
  setupRouterInterceptor()
})

onShow(() => {
  console.log('App Show')
})

onHide(() => {
  console.log('App Hide')
})

// 设置路由拦截器
function setupRouterInterceptor() {
  const userStore = useUserStore()

  // 需要登录的页面
  const authPages = [
    '/subPackages/order/order-list',
    '/subPackages/order/order-detail',
    '/subPackages/invite/invite-center',
    '/subPackages/invite/invite-share',
    '/subPackages/profile/edit-profile',
    '/subPackages/profile/level-info',
    '/subPackages/profile/wallet',
    '/subPackages/profile/income-detail',
    '/subPackages/profile/settings',
    '/subPackages/profile/bank-card-list',
    '/subPackages/profile/bank-card-add',
    '/subPackages/message/message-center',
    '/subPackages/message/message-detail',
    '/subPackages/message/message-settings',
    '/subPackages/service/trial-application'
  ]

  const interceptor = {
    invoke(args: any) {
      // 检查是否需要登录
      const needAuth = authPages.some((page) => args.url.includes(page))

      if (needAuth && !userStore.isLoggedIn) {
        uni.showToast({
          title: '请先登录',
          icon: 'none'
        })
        uni.navigateTo({ url: '/pages/auth/login' })
        return false
      }

      return true
    }
  }

  // 拦截 navigateTo
  uni.addInterceptor('navigateTo', interceptor)

  // 拦截 redirectTo
  uni.addInterceptor('redirectTo', interceptor)

  // 拦截 switchTab
  uni.addInterceptor('switchTab', {
    invoke(args: any) {
      const needAuth = authPages.some((page) => args.url.includes(page))

      if (needAuth && !userStore.isLoggedIn) {
        uni.showModal({
          title: '提示',
          content: '该功能需要登录后使用',
          confirmText: '去登录',
          success: (res) => {
            if (res.confirm) {
              uni.navigateTo({ url: '/pages/auth/login' })
            }
          }
        })
        return false
      }

      return true
    }
  })
}
</script>

<style lang="scss">
/* ========== CSS 变量定义 - 云山掌灯设计系统 ========== */
page {
  /* 主色调 */
  --primary-color: #3a3630;
  --primary-light: #4a4640;
  --primary-dark: #2a2620;

  --secondary-color: #8b7d6b;
  --secondary-light: #a69886;
  --secondary-dark: #6b5d4b;

  /* 背景色 */
  --bg-page: #f9f7f5;
  --bg-card: #ffffff;
  --bg-hover: #f5f3f1;
  --bg-disabled: #efede9;

  /* 辅助色 */
  --accent-gold: #d4b98c;
  --success-color: #738b70;
  --error-color: #946a6a;
  --warning-color: #946a6a;
  --info-color: #8b7d6b;

  /* 文字颜色 */
  --text-primary: #2c2c2c;
  --text-secondary: #777777;
  --text-tertiary: #999999;
  --text-placeholder: #aaaaaa;
  --text-white: #ffffff;

  /* 边框颜色 */
  --border-color: #e8e6e3;
  --border-light: #f0eeeb;
  --border-dark: #d8d6d3;

  /* 阴影 */
  --shadow-sm: 0 2rpx 8rpx rgba(58, 54, 48, 0.08);
  --shadow-md: 0 4rpx 16rpx rgba(58, 54, 48, 0.12);
  --shadow-lg: 0 8rpx 24rpx rgba(58, 54, 48, 0.15);

  /* 间距系统 */
  --spacing-xs: 8rpx;
  --spacing-sm: 16rpx;
  --spacing-md: 32rpx;
  --spacing-lg: 48rpx;
  --spacing-xl: 64rpx;
  --spacing-2xl: 80rpx;
  --spacing-3xl: 96rpx;

  /* 圆角 */
  --radius-sm: 16rpx;
  --radius-md: 24rpx;
  --radius-lg: 24rpx;
  --radius-xl: 32rpx;
  --radius-full: 9999px;

  /* 字体大小 */
  --font-xs: 20rpx;
  --font-sm: 24rpx;
  --font-base: 28rpx;
  --font-lg: 32rpx;
  --font-xl: 36rpx;
  --font-2xl: 40rpx;
  --font-3xl: 48rpx;

  /* 字重 */
  --font-normal: 400;
  --font-medium: 500;
  --font-semibold: 600;
  --font-bold: 700;

  /* 行高 */
  --line-height-tight: 1.2;
  --line-height-normal: 1.5;
  --line-height-relaxed: 1.75;

  /* 过渡 */
  --transition-fast: 0.15s ease;
  --transition-base: 0.3s ease;
  --transition-slow: 0.5s ease;

  /* 全局样式 */
  background-color: #f9f7f5;
  font-family:
    -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell',
    'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
  font-size: 28rpx;
  color: #2c2c2c;
  line-height: 1.5;
}

/* 重置样式 */
view,
text,
button,
input,
textarea {
  box-sizing: border-box;
}

button {
  border: none;
  outline: none;
  background: none;
  padding: 0;
  margin: 0;
}

button::after {
  border: none;
}

/* Placeholder 样式 */
input::placeholder,
textarea::placeholder {
  color: var(--text-placeholder);
  opacity: 1;
}

/* 微信小程序 placeholder 样式 */
input::-webkit-input-placeholder,
textarea::-webkit-input-placeholder {
  color: var(--text-placeholder);
}

input:-moz-placeholder,
textarea:-moz-placeholder {
  color: var(--text-placeholder);
}

input::-moz-placeholder,
textarea::-moz-placeholder {
  color: var(--text-placeholder);
}

input:-ms-input-placeholder,
textarea:-ms-input-placeholder {
  color: var(--text-placeholder);
}

/* 表单输入框通用样式 */
.form-input {
  width: 100%;
  height: 88rpx;
  background: var(--bg-card);
  border-radius: var(--radius-md);
  // padding: 0 var(--spacing-md);
  font-size: var(--font-base);
  border: none;
  // box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.04);
}

/* 滚动条样式（H5） */
::-webkit-scrollbar {
  width: 8rpx;
  height: 8rpx;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
}

::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 4rpx;
}

::-webkit-scrollbar-thumb:hover {
  background: #555;
}
</style>
