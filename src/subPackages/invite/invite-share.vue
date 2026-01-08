<template>
  <view class="invite-share-page">
    <!-- 头部视觉区 -->
    <view class="header-section">
      <view class="header-bg"></view>
      <view class="header-content">
        <view class="inviter-info">
          <view class="inviter-avatar">
            <image v-if="inviterAvatar" :src="inviterAvatar" mode="aspectFill" />
            <text v-else>{{ inviterName.charAt(0) }}</text>
          </view>
          <view class="inviter-details">
            <text class="inviter-name">{{ inviterName }}</text>
            <text class="inviter-badge">{{ inviterLevel }} {{ inviterRole }}</text>
          </view>
        </view>

        <text class="main-title">邀你一起入驻掌灯私宴\n接单赚报酬!</text>
        <text class="sub-title">无押金、食材全包、时间自由\n入驻即接基础订单</text>

        <view class="benefit-tag">
          <text>被邀请人注册,邀请人得10元\n你接单赚更多!</text>
        </view>
      </view>
    </view>

    <!-- 平台介绍区 -->
    <view class="platform-section">
      <text class="section-title">为什么选择掌灯私宴?</text>
      <view class="features-grid">
        <view class="feature-item">
          <text class="feature-icon">📋</text>
          <text class="feature-title">订单稳定</text>
          <text class="feature-desc">平台派单\n不用自己找客户</text>
        </view>
        <view class="feature-item">
          <text class="feature-icon">🥘</text>
          <text class="feature-title">成本无忧</text>
          <text class="feature-desc">食材、菜单\n平台全包</text>
        </view>
        <view class="feature-item">
          <text class="feature-icon">💰</text>
          <text class="feature-title">结算及时</text>
          <text class="feature-desc">按单结算\nT+1到账</text>
        </view>
      </view>
    </view>

    <!-- 邀请说明区 -->
    <view class="benefits-section">
      <text class="section-title">邀请福利,双方共赢</text>
      <view class="benefits-grid">
        <view class="benefit-card">
          <text class="card-title">邀请人得奖励</text>
          <view class="benefit-list">
            <text class="benefit-item">✓ 被邀请人完成实名认证+入驻审核通过,邀请人立得10元奖励</text>
            <text class="benefit-item">✓ 奖励无提现门槛,满1元即可提至微信零钱</text>
            <text class="benefit-item">✓ 每月邀请无上限,邀越多赚越多</text>
          </view>
        </view>
        <view class="benefit-card">
          <text class="card-title">被邀请人享权益</text>
          <view class="benefit-list">
            <text class="benefit-item">✓ 注册即解锁基础订单接单权限,时间自由</text>
            <text class="benefit-item">✓ 试菜/试岗后升级等级,解锁高报酬优质订单</text>
            <text class="benefit-item">✓ 邀请同行入驻,你也能赚10元/人</text>
          </view>
        </view>
      </view>
      <text class="benefits-note">奖励发放需审核邀请关系,非自邀/非作弊即可到账</text>
    </view>

    <!-- 核心转化区 -->
    <view class="conversion-section">
      <text class="section-title">扫码注册,绑定邀请关系</text>

      <view class="invite-code-area">
        <text class="code-label">专属邀请码</text>
        <view class="code-display">
          <text class="code-text">{{ inviteCode }}</text>
          <button class="btn-copy" @click="copyInviteCode">复制</button>
        </view>
        <text class="code-hint">注册时填写该邀请码,即可绑定邀请关系</text>
      </view>

      <view class="qrcode-area">
        <view class="qrcode-wrapper">
          <image v-if="qrcodeUrl" class="qrcode-img" :src="qrcodeUrl" mode="aspectFit" />
          <view v-else-if="qrcodeLoading" class="qrcode-loading">
            <text>加载中...</text>
          </view>
          <view v-else class="qrcode-placeholder">
            <text>二维码加载失败</text>
          </view>
        </view>
        <text class="qrcode-label">掌灯私宴 - 厨师/服务员端</text>
        <text class="qrcode-guide">微信扫码→选择职业→填写邀请码→完成注册</text>
        <!-- 已完成注册的用户不显示跳转按钮 -->
        <button
          v-if="!isProfileCompleted"
          class="btn btn-primary btn-large btn-block mt-md"
          @click="handleJumpMiniProgram"
        >
          点击跳转小程序
        </button>
      </view>
    </view>

    <!-- 注册步骤指引 -->
    <view class="steps-section">
      <text class="section-title">注册仅需3步,1分钟搞定</text>
      <view class="steps-list">
        <view class="step-item">
          <text class="step-number">1</text>
          <view class="step-content">
            <text class="step-icon">📱</text>
            <view class="step-text">
              <text class="step-strong">扫码</text>
              <text class="step-desc">微信扫描上方二维码,进入掌灯私宴小程序</text>
            </view>
          </view>
        </view>
        <view class="step-item">
          <text class="step-number">2</text>
          <view class="step-content">
            <text class="step-icon">✍️</text>
            <view class="step-text">
              <text class="step-strong">注册</text>
              <text class="step-desc">手机号验证码登录,选择职业(厨师/服务员)</text>
            </view>
          </view>
        </view>
        <view class="step-item">
          <text class="step-number">3</text>
          <view class="step-content">
            <text class="step-icon">🔗</text>
            <view class="step-text">
              <text class="step-strong">绑定</text>
              <text class="step-desc">填写邀请码「{{ inviteCode }}」,完成实名认证即可接单</text>
            </view>
          </view>
        </view>
      </view>
    </view>

    <!-- 底部兜底区 -->
    <view class="footer-section">
      <view class="contact-info">
        <text class="contact-title">有疑问?联系平台客服</text>
        <text class="contact-phone" @click="handleCallPhone">📞 138****8888</text>
      </view>
      <view class="links">
        <text class="link-item">《邀请奖励规则》</text>
        <text class="link-item">《入驻须知》</text>
      </view>
      <text class="copyright">© 掌灯私宴 版权所有</text>
    </view>

    <!-- 底部固定操作栏 -->
    <view class="fixed-bottom-bar">
      <button class="btn btn-primary btn-block btn-share" @click="handleShare">立即邀请好友</button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { onLoad, onShareAppMessage, onShareTimeline } from '@dcloudio/uni-app'
import { useUserStore } from '@/stores/user'
import { getChefInviteQrcode } from '@/api/invite'

const userStore = useUserStore()

// 是否为分享模式（被邀请人查看）
const isShareMode = ref(false)

// 是否已完成注册（有身份）- 仅对已登录用户有效
const isProfileCompleted = computed(() => {
  if (isShareMode.value) return false // 分享模式下始终显示跳转按钮
  return !!userStore.userInfo?.profileCompleted
})

// 邀请人信息（分享模式从URL参数获取，否则从用户信息获取）
const shareInviterName = ref('')
const shareInviterAvatar = ref('')

const inviterName = computed(() => {
  if (isShareMode.value) return shareInviterName.value || '好友'
  return userStore.userInfo?.realName || '用户'
})
const inviterLevel = computed(() => userStore.userInfo?.userLevel || 'V1')
const inviterRole = computed(() => userStore.userInfo?.chefLevelName || '')
const inviterAvatar = computed(() => {
  if (isShareMode.value) return shareInviterAvatar.value || ''
  return userStore.userInfo?.profile?.professionalPhoto || ''
})

// 邀请码
const inviteCode = ref('')

// 二维码图片地址
const qrcodeUrl = ref('')
const qrcodeLoading = ref(false)

// 加载二维码（仅非分享模式下加载）
const loadQrcode = async () => {
  if (isShareMode.value) return // 分享模式不需要加载二维码接口

  qrcodeLoading.value = true
  try {
    const res = await getChefInviteQrcode()
    qrcodeUrl.value = res.data || ''
  } catch (error) {
    console.error('获取邀请二维码失败:', error)
  } finally {
    qrcodeLoading.value = false
  }
}

// 页面参数类型
interface PageOptions {
  inviteCode?: string
  inviterName?: string
  inviterAvatar?: string
}

onLoad(async (options: PageOptions) => {
  // 检查是否从分享链接进入（URL带有邀请码参数）
  if (options?.inviteCode) {
    isShareMode.value = true
    inviteCode.value = options.inviteCode
    shareInviterName.value = decodeURIComponent(options.inviterName || '')
    shareInviterAvatar.value = decodeURIComponent(options.inviterAvatar || '')
    // 分享模式下直接保存邀请码到本地
    uni.setStorageSync('pendingInviteCode', options.inviteCode)
  } else {
    // 非分享模式，从用户信息获取邀请码
    inviteCode.value = userStore.userInfo?.inviteCode || ''
    // 加载二维码
    await loadQrcode()
  }
})

// 复制邀请码
const copyInviteCode = () => {
  uni.setClipboardData({
    data: inviteCode.value,
    success: () => {
      uni.showToast({
        title: '邀请码已复制',
        icon: 'success'
      })
    }
  })
}

// 分享
const handleShare = () => {
  uni.showShareMenu({
    withShareTicket: true,
    menus: ['shareAppMessage', 'shareTimeline']
  })
  uni.showToast({
    title: '请点击右上角分享',
    icon: 'none'
  })
}

// 跳转小程序
const handleJumpMiniProgram = () => {
  // 存储邀请码到本地，在 profile-form 页面自动填入
  if (inviteCode.value) {
    uni.setStorageSync('pendingInviteCode', inviteCode.value)
  }

  // 检查用户是否已登录
  const token = uni.getStorageSync('token')
  if (token) {
    // 已登录用户：跳转到角色选择页面
    uni.navigateTo({
      url: '/pages/auth/role-select'
    })
  } else {
    // 未登录用户：跳转到登录页面，带上邀请码参数
    uni.navigateTo({
      url: `/pages/auth/login?inviteCode=${inviteCode.value}`
    })
  }
}

// 拨打电话
const handleCallPhone = () => {
  uni.makePhoneCall({
    phoneNumber: '13800138888'
  })
}

// 获取分享路径（带邀请码和邀请人信息）
const getSharePath = () => {
  const code = inviteCode.value
  const name = encodeURIComponent(userStore.userInfo?.realName || '好友')
  const avatar = encodeURIComponent(userStore.userInfo?.avatar || '')
  return `/subPackages/invite/invite-share?inviteCode=${code}&inviterName=${name}&inviterAvatar=${avatar}`
}

// 分享给好友
onShareAppMessage(() => {
  return {
    title: `${userStore.userInfo?.realName || '好友'}邀请你加入掌灯私宴，一起接单赚钱！`,
    path: getSharePath(),
    imageUrl: '' // 可以设置分享图片
  }
})

// 分享到朋友圈
onShareTimeline(() => {
  return {
    title: '掌灯私宴邀你入驻，接单赚报酬！',
    query: `inviteCode=${inviteCode.value}&inviterName=${encodeURIComponent(userStore.userInfo?.realName || '好友')}`
  }
})
</script>

<style scoped lang="scss">
.invite-share-page {
  min-height: 100vh;
  background: linear-gradient(to bottom, #f5f0e6, #ffffff);
  padding-bottom: 160rpx;
}

/* 头部视觉区 */
.header-section {
  position: relative;
  padding: 64rpx 32rpx;
  color: white;
  overflow: hidden;
}

.header-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, #ff7f24 0%, #ff9f4a 100%);
  opacity: 0.95;
}

.header-content {
  position: relative;
  z-index: 1;
}

.inviter-info {
  display: flex;
  align-items: center;
  gap: 24rpx;
  margin-bottom: 64rpx;
}

.inviter-avatar {
  width: 100rpx;
  height: 100rpx;
  border-radius: 50%;
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40rpx;
  font-weight: bold;
  color: #ff7f24;
  overflow: hidden;
  border: 6rpx solid rgba(255, 255, 255, 0.5);
}

.inviter-avatar image {
  width: 100%;
  height: 100%;
}

.inviter-name {
  font-size: 32rpx;
  font-weight: 600;
  display: block;
  margin-bottom: 8rpx;
}

.inviter-badge {
  font-size: 24rpx;
  opacity: 0.9;
  display: block;
}

.main-title {
  font-size: 56rpx;
  font-weight: bold;
  line-height: 1.4;
  margin-bottom: 24rpx;
  display: block;
  text-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.2);
}

.sub-title {
  font-size: 28rpx;
  line-height: 1.6;
  opacity: 0.95;
  margin-bottom: 48rpx;
  display: block;
}

.benefit-tag {
  display: inline-block;
  background: rgba(255, 0, 0, 0.9);
  color: white;
  padding: 16rpx 32rpx;
  border-radius: 16rpx;
  box-shadow: 0 8rpx 24rpx rgba(255, 0, 0, 0.3);
}

.benefit-tag text {
  font-size: 24rpx;
  font-weight: 500;
  line-height: 1.5;
}

/* 平台介绍区 */
.platform-section {
  padding: 64rpx 32rpx;
  background: white;
  margin: 32rpx;
  border-radius: 24rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
}

.section-title {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
  text-align: center;
  margin-bottom: 48rpx;
  display: block;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32rpx;
}

.feature-item {
  text-align: center;
}

.feature-icon {
  font-size: 72rpx;
  margin-bottom: 16rpx;
  display: block;
}

.feature-title {
  font-size: 28rpx;
  font-weight: 600;
  color: #ff7f24;
  margin-bottom: 8rpx;
  display: block;
}

.feature-desc {
  font-size: 24rpx;
  color: #999;
  line-height: 1.5;
  display: block;
}

/* 邀请说明区 */
.benefits-section {
  padding: 64rpx 32rpx;
}

.benefits-grid {
  display: flex;
  flex-direction: column;
  gap: 32rpx;
  margin-bottom: 24rpx;
}

.benefit-card {
  background: white;
  border-radius: 24rpx;
  padding: 32rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
}

.card-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #ff7f24;
  margin-bottom: 24rpx;
  display: block;
}

.benefit-list {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.benefit-item {
  font-size: 24rpx;
  color: #666;
  line-height: 1.8;
  display: block;
}

.benefits-note {
  font-size: 20rpx;
  color: #999;
  text-align: center;
  display: block;
}

/* 核心转化区 */
.conversion-section {
  padding: 64rpx 32rpx;
  background: white;
  margin: 0 32rpx 32rpx;
  border-radius: 24rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
}

.invite-code-area {
  margin-bottom: 80rpx;
}

.code-label {
  font-size: 24rpx;
  color: #999;
  margin-bottom: 16rpx;
  display: block;
}

.code-display {
  display: flex;
  align-items: center;
  gap: 24rpx;
  background: #fff3e0;
  padding: 32rpx;
  border-radius: 16rpx;
  margin-bottom: 16rpx;
}

.code-text {
  flex: 1;
  font-size: 64rpx;
  font-weight: bold;
  color: #ff7f24;
  letter-spacing: 8rpx;
}

.btn-copy {
  background: #ff7f24;
  color: white;
  border: none;
  padding: 16rpx 48rpx;
  border-radius: 16rpx;
  font-size: 24rpx;
  font-weight: 500;
}

.code-hint {
  font-size: 24rpx;
  color: #999;
  text-align: center;
  display: block;
}

.qrcode-area {
  text-align: center;
}

.qrcode-wrapper {
  display: inline-block;
  padding: 32rpx;
  background: white;
  border-radius: 24rpx;
  box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.1);
  margin-bottom: 24rpx;
}

.qrcode-img {
  width: 400rpx;
  height: 400rpx;
}

.qrcode-loading,
.qrcode-placeholder {
  width: 400rpx;
  height: 400rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f5f5f5;
  border-radius: 16rpx;
  color: #999;
  font-size: 28rpx;
}

.qrcode-label {
  font-size: 28rpx;
  color: #333;
  font-weight: 500;
  margin-bottom: 8rpx;
  display: block;
}

.qrcode-guide {
  font-size: 24rpx;
  color: #ff7f24;
  margin-bottom: 32rpx;
  display: block;
}

.btn {
  border-radius: 48rpx;
  font-weight: 500;
  border: none;
}

.btn-primary {
  background: #3a3630;
  color: white;
}

.btn-large {
  padding: 32rpx;
  font-size: 32rpx;
}

.btn-block {
  width: 100%;
}

.mt-md {
  margin-top: 24rpx;
}

/* 注册步骤指引 */
.steps-section {
  padding: 64rpx 32rpx;
}

.steps-list {
  display: flex;
  flex-direction: column;
  gap: 48rpx;
}

.step-item {
  display: flex;
  gap: 24rpx;
}

.step-number {
  width: 64rpx;
  height: 64rpx;
  border-radius: 50%;
  background: #ff7f24;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32rpx;
  font-weight: bold;
  flex-shrink: 0;
}

.step-content {
  flex: 1;
  display: flex;
  gap: 24rpx;
  align-items: flex-start;
}

.step-icon {
  font-size: 48rpx;
  flex-shrink: 0;
}

.step-text {
  flex: 1;
}

.step-strong {
  font-size: 28rpx;
  color: #333;
  font-weight: 600;
  display: block;
  margin-bottom: 8rpx;
}

.step-desc {
  font-size: 24rpx;
  color: #666;
  line-height: 1.6;
  display: block;
}

/* 底部兜底区 */
.footer-section {
  padding: 64rpx 32rpx;
  text-align: center;
  background: white;
  margin: 0 32rpx;
  border-radius: 24rpx;
}

.contact-info {
  margin-bottom: 48rpx;
}

.contact-title {
  font-size: 28rpx;
  color: #333;
  margin-bottom: 16rpx;
  display: block;
}

.contact-phone {
  font-size: 32rpx;
  color: #ff7f24;
  font-weight: 500;
  display: block;
}

.links {
  display: flex;
  justify-content: center;
  gap: 32rpx;
  margin-bottom: 32rpx;
}

.link-item {
  font-size: 24rpx;
  color: #4a90e2;
}

.copyright {
  font-size: 20rpx;
  color: #999;
  display: block;
}

/* 底部固定栏 */
.fixed-bottom-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: white;
  padding: 24rpx 32rpx;
  box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.05);
  z-index: 100;
}

.btn-share {
  background: #07c160;
  font-size: 32rpx;
  padding: 28rpx;
  border-radius: 48rpx;
}
</style>
