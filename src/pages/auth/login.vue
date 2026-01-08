<template>
  <view class="login-page page">
    <!-- 顶部装饰 -->
    <view class="login-header">
      <image src="/static/images/logo.png" class="logo" mode="aspectFit" @error="handleLogoError" />
      <text class="title">掌灯私宴</text>
      <text class="subtitle">厨师/服务员端</text>
    </view>

    <!-- 登录表单 -->
    <view class="login-form">
      <!-- 微信一键登录按钮 - 未勾选协议时 -->
      <button v-if="!agreedToTerms" class="btn-wechat" @click="showAgreementTip">
        <text>微信一键登录</text>
      </button>
      <!-- 微信一键登录按钮 - 已勾选协议时 -->
      <button
        v-else
        class="btn-wechat"
        open-type="getPhoneNumber"
        @getphonenumber="handleGetPhoneNumber"
        :loading="loading"
      >
        <text>微信一键登录</text>
      </button>

      <!-- 协议勾选 -->
      <view class="agreement-box">
        <checkbox-group @change="handleAgreementChange">
          <label class="agreement-label">
            <checkbox :checked="agreedToTerms" color="#3a3630" />
            <text class="agreement-text">
              我已阅读并同意
              <text class="link" @click.stop="goToAgreement">《用户协议》</text>
              和
              <text class="link" @click.stop="goToPrivacy">《隐私政策》</text>
            </text>
          </label>
        </checkbox-group>
      </view>
    </view>

    <!-- 底部装饰 -->
    <view class="login-footer">
      <text class="footer-text">新用户登录自动注册</text>
      <text class="footer-text tips">授权手机号仅用于登录验证</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { useUserStore } from '@/stores/user'
import { post } from '@/utils/request'
import { getCurrentUser, type CurrentUserResponse } from '@/api/chef'

const userStore = useUserStore()

// 状态数据
const loading = ref(false)
const agreedToTerms = ref(false)

/**
 * 厨师用户数据类型（登录和绑定手机号都返回此类型）
 */
interface ChefUserData {
  token: string
  userId: string
  thirdUserId: string
  nickName: string
  realName: string
  avatar: string
  phone: string
  isAdmin: boolean
  openId: string
  unionId: string
  inviteCode: string
  verified: boolean | null
}

/**
 * 厨师端绑定手机号请求类型
 */
interface ChefBindPhoneRequest {
  code: string
  thirdUserId: string
  nickName: string
  avatar: string
}

// 从URL参数获取的邀请码
const pendingInviteCode = ref('')

onLoad((options: { inviteCode?: string }) => {
  // 从缓存读取协议勾选状态，没有则默认不勾选
  agreedToTerms.value = uni.getStorageSync('checkedAgreement') || false

  // 如果URL带有邀请码参数，保存到本地
  if (options?.inviteCode) {
    pendingInviteCode.value = options.inviteCode
    uni.setStorageSync('pendingInviteCode', options.inviteCode)
  }
})

// Logo 加载失败处理
const handleLogoError = () => {
  console.log('Logo 加载失败，使用默认文字')
}

// 协议勾选处理
const handleAgreementChange = (e: any) => {
  const checked = e.detail.value.length > 0
  agreedToTerms.value = checked
  if (checked) {
    uni.setStorageSync('checkedAgreement', true)
  } else {
    uni.setStorageSync('checkedAgreement', false)
  }
}

// 未勾选协议时的提示
const showAgreementTip = () => {
  uni.showModal({
    title: '温馨提示',
    content: '请先阅读并同意《用户协议》和《隐私政策》',
    showCancel: false,
    confirmText: '我知道了'
  })
}

// 处理获取手机号
const handleGetPhoneNumber = async (e: any) => {
  // 检查用户是否拒绝授权
  if (e.detail.errMsg !== 'getPhoneNumber:ok') {
    uni.showToast({
      title: '您拒绝了授权',
      icon: 'none',
      duration: 2000
    })
    return
  }

  const phoneCode = e.detail.code
  if (!phoneCode) {
    uni.showToast({
      title: '获取手机号失败，请重试',
      icon: 'none'
    })
    return
  }

  // 开始登录流程
  loading.value = true
  uni.showLoading({
    title: '登录中...',
    mask: true
  })

  try {
    // 步骤1: 微信登录
    const wxLoginResult = await wxLogin()
    if (!wxLoginResult) {
      throw new Error('微信登录失败')
    }

    // 步骤2: 调用厨师端登录接口
    await chefLoginAndBindPhone(wxLoginResult, phoneCode)
  } catch (error: any) {
    console.error('登录失败:', error)
    uni.hideLoading()
    uni.showToast({
      title: error.message || '登录失败，请重试',
      icon: 'none'
    })
  } finally {
    loading.value = false
  }
}

// 微信登录
const wxLogin = (): Promise<string> => {
  return new Promise((resolve, reject) => {
    uni.login({
      provider: 'weixin',
      success(res: any) {
        if (res.code) {
          resolve(res.code)
        } else {
          reject(new Error('获取登录凭证失败'))
        }
      },
      fail() {
        reject(new Error('微信登录失败'))
      }
    })
  })
}

// 厨师端登录并绑定手机号
const chefLoginAndBindPhone = async (loginCode: string, phoneCode: string) => {
  // 步骤1: 调用厨师端登录接口
  const loginRes = await post<ChefUserData>('/system/chef/login', null, {
    query: { code: loginCode }
  })

  if (loginRes.code === 0 && loginRes.data) {
    const loginData = loginRes.data
    const token = loginData.token || ''

    // 步骤2: 判断 token 是否为空
    if (token) {
      // token 不为空，代表老用户，直接登录成功
      await saveUserInfoAndNavigate(loginData)
    } else {
      // token 为空，代表新用户，需要调用 bind_phone 接口绑定手机号
      const bindReqData: ChefBindPhoneRequest = {
        code: phoneCode,
        thirdUserId: loginData.thirdUserId,
        nickName: loginData.nickName || '',
        avatar: loginData.avatar || ''
      }

      const bindRes = await post<ChefUserData>('/system/chef/bind_phone', bindReqData)

      if (bindRes.code === 0 && bindRes.data) {
        const bindData = bindRes.data

        // 保存完整用户信息
        await saveUserInfoAndNavigate(bindData)
      } else {
        throw new Error(bindRes.message || '绑定手机号失败')
      }
    }
  } else {
    throw new Error(loginRes.message || '登录失败')
  }
}

// 保存用户信息并跳转
const saveUserInfoAndNavigate = async (userData: ChefUserData) => {
  // 保存 token
  userStore.token = userData.token
  uni.setStorageSync('token', userStore.token)

  // 调用获取用户信息接口，获取最新用户数据
  let isNewUser = false
  try {
    const userRes = await getCurrentUser()
    if (userRes.code === 0 && userRes.data) {
      const currentUser = userRes.data
      // 合并用户信息，以接口返回的数据为准
      userStore.userInfo = {
        ...userData,
        id: String(currentUser.userId || userData.userId),
        phone: currentUser.phone || userData.phone,
        nickName: currentUser.nickName || userData.nickName,
        avatar: currentUser.avatar || userData.avatar,
        openId: currentUser.openId || userData.openId,
        unionId: currentUser.unionId || userData.unionId,
        inviteCode: currentUser.inviteCode || userData.inviteCode,
        isAdmin: currentUser.isAdmin ?? userData.isAdmin,
        verified: currentUser.verified,
        // 根据后端verified字段设置realNameVerified
        realNameVerified: currentUser.verified === 1,
        // 用户实名认证信息
        userAuth: currentUser.userAuth,
        // 厨师/服务员信息
        chef: currentUser.chef,
        // 如果有chef信息，设置chefType
        chefType: currentUser.chef?.chefType as 'CHEF' | 'WAITER' | undefined,
        // 是否已完善资料
        profileCompleted: !!currentUser.chef?.chefId
      }
      // 判断是否为新用户（未完善资料）
      isNewUser = !currentUser.chef?.chefId
    } else {
      // 接口调用失败，使用登录返回的数据
      userStore.userInfo = { ...userData }
      isNewUser = true
    }
  } catch (error) {
    console.error('获取用户信息失败:', error)
    // 接口调用失败，使用登录返回的数据
    userStore.userInfo = { ...userData }
    isNewUser = true
  }

  // 保存到本地存储
  uni.setStorageSync('userInfo', userStore.userInfo)

  uni.hideLoading()
  uni.showToast({
    title: '登录成功',
    icon: 'success',
    duration: 1500
  })

  // 根据用户状态跳转
  setTimeout(() => {
    if (isNewUser) {
      // 新用户跳转到角色选择页面，继续完善资料流程
      uni.navigateTo({
        url: '/pages/auth/role-select'
      })
    } else {
      // 老用户跳转到工作台页面
      uni.switchTab({
        url: '/pages/home/workbench'
      })
    }
  }, 1500)
}

// 跳转到用户协议
const goToAgreement = () => {
  uni.showToast({
    title: '功能开发中',
    icon: 'none'
  })
}

// 跳转到隐私政策
const goToPrivacy = () => {
  uni.showToast({
    title: '功能开发中',
    icon: 'none'
  })
}
</script>

<style scoped lang="scss">
.login-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #f9f7f5 0%, #ffffff 100%);
  padding: 120rpx 64rpx 80rpx;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.login-header {
  text-align: center;
  margin-bottom: 120rpx;

  .logo {
    width: 160rpx;
    height: 160rpx;
    margin-bottom: 32rpx;
    display: block;
    margin-left: auto;
    margin-right: auto;
  }

  .title {
    display: block;
    font-size: 48rpx;
    font-weight: bold;
    color: #3a3630;
    margin-bottom: 16rpx;
  }

  .subtitle {
    display: block;
    font-size: 28rpx;
    color: #8b7d6b;
  }
}

.login-form {
  // 微信一键登录按钮
  .btn-wechat {
    width: 100%;
    height: 96rpx;
    background: #07c160;
    color: white;
    border-radius: 24rpx;
    font-size: 32rpx;
    font-weight: 500;
    border: none;
    box-shadow: 0 4rpx 16rpx rgba(7, 193, 96, 0.3);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 16rpx;
    margin-bottom: 40rpx;
    transition: all 0.3s;

    &::after {
      border: none;
    }

    .wechat-icon {
      font-size: 40rpx;
      line-height: 1;
    }

    &:active {
      opacity: 0.8;
      transform: scale(0.98);
    }
  }

  // 协议勾选框
  .agreement-box {
    margin-top: 32rpx;

    .agreement-label {
      display: flex;
      align-items: center;
      gap: 8rpx;
      font-size: 24rpx;

      checkbox {
        transform: scale(0.8);
        flex-shrink: 0;
      }

      .agreement-text {
        color: #666;
        line-height: 1.4;
        flex: 1;

        .link {
          color: #3a3630;
          text-decoration: underline;
          font-weight: 500;
        }
      }
    }
  }
}

.login-footer {
  margin-top: auto;
  text-align: center;
  padding-top: 80rpx;

  .footer-text {
    display: block;
    font-size: 24rpx;
    color: #999;
    margin-bottom: 12rpx;

    &.tips {
      font-size: 22rpx;
      color: #bbb;
    }
  }
}
</style>
