<template>
  <view class="personal-center-page">
    <!-- 未登录状态 -->
    <view v-if="!userStore.isLoggedIn" class="guest-section">
      <view class="guest-header">
        <view class="guest-avatar-wrapper">
          <view class="guest-avatar">
            <view class="avatar-emoji i-carbon-user"></view>
          </view>
          <view class="avatar-ring"></view>
        </view>
        <text class="guest-name">Hi，欢迎来到智慧到家</text>
        <text class="guest-tip">登录后享受专属服务和数据统计</text>
        <button class="btn-login primary" @click="handleLogin">
          <text class="btn-text">立即登录</text>
        </button>
      </view>

      <view class="container">
        <!-- 功能预览卡片 -->
        <view class="feature-preview">
          <text class="preview-title">登录后您可以</text>
          <view class="feature-grid">
            <view class="feature-item">
              <view class="feature-icon-wrapper">
                <view class="feature-icon i-carbon-document"></view>
              </view>
              <text class="feature-label">接单赚钱</text>
            </view>
            <view class="feature-item">
              <view class="feature-icon-wrapper">
                <view class="feature-icon i-carbon-money"></view>
              </view>
              <text class="feature-label">查看收益</text>
            </view>
            <view class="feature-item">
              <view class="feature-icon-wrapper">
                <view class="feature-icon i-carbon-star"></view>
              </view>
              <text class="feature-label">服务评价</text>
            </view>
            <view class="feature-item">
              <view class="feature-icon-wrapper">
                <view class="feature-icon i-carbon-gift"></view>
              </view>
              <text class="feature-label">邀请奖励</text>
            </view>
          </view>
        </view>

        <!-- 快捷入口 -->
        <view class="section-header">
          <text class="section-title-text">快捷入口</text>
        </view>
        <view class="menu-section">
          <view class="menu-item" @click="handleNavigate('/subPackages/service/platform-intro')">
            <view class="menu-icon-wrapper">
              <view class="menu-icon i-carbon-information"></view>
            </view>
            <text class="menu-label">平台介绍</text>
            <text class="menu-arrow">›</text>
          </view>
          <view class="menu-item" @click="handleNavigate('/subPackages/service/help-center')">
            <view class="menu-icon-wrapper">
              <view class="menu-icon i-carbon-help"></view>
            </view>
            <text class="menu-label">帮助中心</text>
            <text class="menu-arrow">›</text>
          </view>
          <view class="menu-item" @click="handleNavigate('/pages/service/service-center')">
            <view class="menu-icon-wrapper">
              <view class="menu-icon i-carbon-user-multiple"></view>
            </view>
            <text class="menu-label">联系客服</text>
            <text class="menu-arrow">›</text>
          </view>
        </view>

        <!-- 引导登录卡片 -->
        <view class="login-guide-card" @click="handleLogin">
          <view class="guide-content">
            <text class="guide-title">立即加入我们</text>
            <text class="guide-subtitle">开启您的服务之旅，收获更多可能</text>
          </view>
          <view class="guide-action">
            <text class="guide-btn">去登录 →</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 已登录状态 -->
    <template v-else>
      <view class="profile-header">
        <!-- 个人信息卡片 - 提升视觉层次 -->
        <view class="profile-card">
          <view class="profile-info">
            <view class="avatar avatar-large" @click="handleEditProfile">
              <text class="avatar-text">{{ userInitial }}</text>
              <view class="avatar-badge">
                <view class="badge-icon i-carbon-edit"></view>
              </view>
            </view>
            <view class="profile-details">
              <view class="name-wrapper">
                <text class="profile-name">{{
                  userStore.userInfo?.userAuth?.name || userStore.userInfo?.chef?.chefName
                }}</text>
                <view class="level-badge-small" :style="{ backgroundColor: levelColor }">
                  <text class="level-text-small">{{ userStore.level || 'V1' }}</text>
                </view>
              </view>
              <text class="profile-phone">{{ formatPhone(userStore.userInfo?.phone) }}</text>
              <view class="profile-tags">
                <text class="tag" v-if="userStore.userInfo?.chef">{{
                  userStore.userInfo?.chef?.chefLevelName || '初级厨师'
                }}</text>
                <text v-if="userStore.isRealNameVerified" class="tag verified"> 已认证 </text>
              </view>
            </view>
          </view>
        </view>

        <!-- 数据卡片 - 重新设计为更现代的风格 -->
        <view class="stats-card">
          <view class="stats-header">
            <text class="stats-title">本月数据</text>
            <!-- <text class="stats-more" @click="handleNavigate('/pages/profile/data-center')"
              >查看详情 →</text
            > -->
          </view>
          <view class="stats-grid">
            <view class="stat-item" @click="handleNavigate('/subPackages/order/order-list')">
              <view class="stat-icon-wrapper primary">
                <view class="stat-icon i-carbon-document"></view>
              </view>
              <text class="stat-value">{{ statsData?.totalCompletedOrders || 0 }}</text>
              <text class="stat-label">完成订单</text>
            </view>
            <view class="stat-item clickable" @click="handleViewRating">
              <view class="stat-icon-wrapper warning">
                <view class="stat-icon i-carbon-star"></view>
              </view>
              <text class="stat-value">{{ statsData?.tating || 0 }}</text>
              <text class="stat-label">服务评分</text>
            </view>
            <view class="stat-item" @click="handleNavigate('/subPackages/invite/invite-share')">
              <view class="stat-icon-wrapper success">
                <view class="stat-icon i-carbon-gift"></view>
              </view>
              <text class="stat-value">{{ statsData?.inviteeSuccessCount || 0 }}</text>
              <text class="stat-label">成功邀请</text>
            </view>
          </view>
        </view>
      </view>

      <view class="container">
        <!-- 优化的钱包卡片 - 更吸引眼球 -->
        <view class="wallet-card" @click="handleNavigate('/subPackages/profile/wallet')">
          <view class="wallet-bg">
            <view class="wallet-header">
              <view class="wallet-title-wrapper">
                <view class="wallet-icon i-carbon-money"></view>
                <text class="wallet-title">我的钱包</text>
              </view>
              <text class="wallet-arrow">查看明细 →</text>
            </view>
            <view class="wallet-balance">
              <view class="balance-item">
                <text class="balance-label">可用余额</text>
                <text class="balance-value"
                  >¥{{ formatMoney(statsData?.availableIncome || 0) }}</text
                >
              </view>
              <view class="balance-divider"></view>
              <view class="balance-item">
                <text class="balance-label">累计收入</text>
                <text class="balance-value secondary"
                  >¥{{ formatMoney(statsData?.totalIncome || 0) }}</text
                >
              </view>
            </view>
          </view>
        </view>

        <!-- 快捷功能区 - 重新分组设计 -->
        <view class="section-header">
          <text class="section-title-text">快捷功能</text>
        </view>
        <view class="quick-actions">
          <view class="quick-action-item" @click="handleEditProfile">
            <view class="action-icon-bg primary">
              <view class="action-icon i-carbon-edit"></view>
            </view>
            <text class="action-label">编辑资料</text>
          </view>
          <view
            class="quick-action-item"
            @click="handleNavigate('/subPackages/profile/level-info')"
          >
            <view class="action-icon-bg warning">
              <view class="action-icon i-carbon-star"></view>
            </view>
            <text class="action-label">等级规则</text>
          </view>
          <view class="quick-action-item" @click="handleNavigate('/subPackages/order/order-list')">
            <view class="action-icon-bg success">
              <view class="action-icon i-carbon-document"></view>
            </view>
            <text class="action-label">我的订单</text>
          </view>
          <view class="quick-action-item" @click="handleNavigate('/pages/service/service-center')">
            <view class="action-icon-bg info">
              <view class="action-icon i-carbon-user-multiple"></view>
            </view>
            <text class="action-label">客服中心</text>
          </view>
        </view>

        <!-- 账户安全 -->
        <view class="section-header">
          <text class="section-title-text">账户安全</text>
        </view>
        <view class="menu-section">
          <view class="menu-item" @click="handleRealName">
            <view class="menu-icon-wrapper">
              <view class="menu-icon i-carbon-badge"></view>
            </view>
            <text class="menu-label">实名认证</text>
            <view class="status-badge" :class="{ verified: userStore.isRealNameVerified }">
              <text class="status-text">
                {{ userStore.isRealNameVerified ? '已认证' : '未认证' }}
              </text>
            </view>
            <text class="menu-arrow">›</text>
          </view>

          <view class="menu-item" @click="handleInviteCode">
            <view class="menu-icon-wrapper">
              <view class="menu-icon i-carbon-password"></view>
            </view>
            <text class="menu-label">我的邀请码</text>
            <text class="menu-value">{{ inviterCode || '未填写' }}</text>
            <text class="menu-arrow">›</text>
          </view>
        </view>

        <!-- 其他设置 -->
        <view class="section-header">
          <text class="section-title-text">其他</text>
        </view>
        <view class="menu-section">
          <view class="menu-item" @click="handleNavigate('/subPackages/profile/settings')">
            <view class="menu-icon-wrapper">
              <view class="menu-icon i-carbon-settings"></view>
            </view>
            <text class="menu-label">设置</text>
            <text class="menu-arrow">›</text>
          </view>
        </view>

        <!-- 邀请推广卡片 -->
        <view class="invite-promo-card" @click="handleNavigate('/subPackages/invite/invite-share')">
          <view class="promo-header">
            <text class="promo-icon">🎉</text>
            <text class="promo-title">邀请好友入驻,双方共赢</text>
          </view>
          <view class="promo-content">
            <view class="promo-benefit">
              <view class="benefit-icon i-carbon-money"></view>
              <text class="benefit-text"
                >邀请人得<text class="benefit-highlight">10元</text>奖励</text
              >
            </view>
            <view class="promo-benefit">
              <view class="benefit-icon i-carbon-gift"></view>
              <text class="benefit-text">被邀请人享权益</text>
            </view>
          </view>
          <view class="promo-action">
            <text class="action-text">立即邀请</text>
            <text class="action-arrow">→</text>
          </view>
        </view>

        <button class="btn-logout" @click="handleLogout">退出登录</button>
      </view>
    </template>
    <custom-tab-bar />
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { useUserStore } from '@/stores/user'
import { useTabbarStore } from '@/stores/tabbar'
import { formatMoney, formatPhone, getLevelColor } from '@/utils/format-helpers'
import { getUserStats, type UserStats } from '@/api/user'

const userStore = useUserStore()
const tabbarStore = useTabbarStore()

// 收益统计数据
const statsData = ref<UserStats | null>(null)
const statsLoading = ref(false)

// 设置当前页为选中状态
onShow(async () => {
  tabbarStore.setSelectedIndex(2)
  // 已登录用户刷新用户信息（获取最新审核状态等）
  if (userStore.isLoggedIn) {
    await userStore.refreshUserInfo()
  }
  // 加载收益统计数据
  loadUserStats()
})

/**
 * 加载用户收益统计
 */
const loadUserStats = async () => {
  if (!userStore.isLoggedIn) return

  statsLoading.value = true
  try {
    const res = await getUserStats({
      hideErrorToast: true
    })
    statsData.value = res.data
  } catch (error) {
    console.error('加载收益统计失败:', error)
  } finally {
    statsLoading.value = false
  }
}

const userInitial = computed(() => {
  const name = userStore.userInfo?.userAuth?.name || userStore.userInfo?.chef?.chefName || '用户'
  return name.charAt(0)
})

const levelColor = computed(() => getLevelColor(userStore.level))
const inviterCode = computed(() => userStore.userInfo?.inviterCode)

const handleLogin = () => {
  uni.navigateTo({
    url: '/pages/auth/login'
  })
}

const handleNavigate = (url: string) => {
  uni.navigateTo({ url })
}

const handleEditProfile = () => {
  uni.navigateTo({
    url: '/subPackages/profile/edit-profile'
  })
}

const handleViewRating = () => {
  const stats = statsData.value
  uni.showModal({
    title: '我的评分详情',
    content: `服务评分: ${stats?.rating || 0}分\n完成订单: ${stats?.totalCompletedOrders || 0}单\n完成率: ${stats?.orderCompletionRate || 0}%`,
    showCancel: false
  })
}

const handleRealName = () => {
  if (userStore.isRealNameVerified) {
    uni.showToast({
      title: '您已完成实名认证',
      icon: 'none'
    })
  } else {
    uni.navigateTo({
      url: '/pages/auth/real-name'
    })
  }
}

const handleInviteCode = () => {
  if (inviterCode.value) {
    uni.showModal({
      title: '提示',
      content: `您已填写邀请码：${inviterCode.value}\n邀请码仅可填写一次，无法修改`,
      showCancel: false
    })
    return
  }

  uni.showModal({
    title: '填写邀请码',
    editable: true,
    placeholderText: '请输入邀请码（仅可填写一次）',
    success: (res) => {
      if (res.confirm && res.content) {
        const code = res.content.trim()
        if (code.length < 4) {
          uni.showToast({
            title: '请输入有效的邀请码',
            icon: 'none'
          })
          return
        }

        uni.showModal({
          title: '确认填写',
          content: `确认填写邀请码：${code}？\n填写后将无法修改`,
          success: (confirmRes) => {
            if (confirmRes.confirm) {
              // TODO: 更新邀请码
              uni.showToast({
                title: '邀请码填写成功！',
                icon: 'success'
              })
            }
          }
        })
      }
    }
  })
}

const handleLogout = () => {
  uni.showModal({
    title: '确认退出登录吗?',
    success: (res) => {
      if (res.confirm) {
        userStore.logout()
      }
    }
  })
}
</script>

<style scoped lang="scss">
.personal-center-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #3a3630 0%, #f9f7f5 480rpx);
  padding-bottom: 120rpx;
}

/* 未登录状态 */
.guest-section {
  min-height: calc(100vh - 120rpx);
}

.guest-header {
  padding: 80rpx 32rpx 64rpx;
  text-align: center;
  color: white;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: -100rpx;
    left: 50%;
    transform: translateX(-50%);
    width: 600rpx;
    height: 600rpx;
    background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%);
    border-radius: 50%;
    pointer-events: none;
  }
}

.guest-avatar-wrapper {
  position: relative;
  width: 180rpx;
  height: 180rpx;
  margin: 0 auto 40rpx;
}

.guest-avatar {
  width: 180rpx;
  height: 180rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.3), rgba(255, 255, 255, 0.15));
  backdrop-filter: blur(20rpx);
  display: flex;
  align-items: center;
  justify-content: center;
  border: 4rpx solid rgba(255, 255, 255, 0.4);
  box-shadow: 0 16rpx 48rpx rgba(0, 0, 0, 0.2);
  position: relative;
  z-index: 2;
}

.avatar-emoji {
  width: 88rpx;
  height: 88rpx;
  background-color: white;
}

.avatar-ring {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 220rpx;
  height: 220rpx;
  border-radius: 50%;
  border: 2rpx dashed rgba(255, 255, 255, 0.3);
  z-index: 1;
  animation: rotate 20s linear infinite;
}

@keyframes rotate {
  from {
    transform: translate(-50%, -50%) rotate(0deg);
  }
  to {
    transform: translate(-50%, -50%) rotate(360deg);
  }
}

.guest-name {
  display: block;
  font-size: 44rpx;
  font-weight: bold;
  margin-bottom: 16rpx;
  text-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.2);
  position: relative;
  z-index: 2;
}

.guest-tip {
  display: block;
  font-size: 26rpx;
  opacity: 0.92;
  margin-bottom: 48rpx;
  line-height: 1.6;
  position: relative;
  z-index: 2;
}

.btn-login {
  width: 100%;
  max-width: 600rpx;
  border-radius: 48rpx;
  font-size: 32rpx;
  font-weight: 500;
  border: none;
  margin: 0 auto 16rpx;
  display: block;
  transition: all 0.3s;
  position: relative;
  z-index: 2;

  &.primary {
    background: white;
    color: #3a3630;
    box-shadow: 0 8rpx 24rpx rgba(255, 255, 255, 0.25);

    &:active {
      transform: scale(0.98);
      box-shadow: 0 4rpx 16rpx rgba(255, 255, 255, 0.2);
    }
  }

  &.secondary {
    background: rgba(255, 255, 255, 0.2);
    color: white;
    border: 2rpx solid rgba(255, 255, 255, 0.5);
    backdrop-filter: blur(10rpx);

    &:active {
      background: rgba(255, 255, 255, 0.25);
      transform: scale(0.98);
    }
  }

  .btn-text {
    font-size: 32rpx;
  }
}

/* 功能预览卡片 */
.feature-preview {
  background: white;
  border-radius: 32rpx;
  padding: 40rpx 32rpx;
  margin-bottom: 24rpx;
  box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.08);
}

.preview-title {
  display: block;
  font-size: 32rpx;
  font-weight: bold;
  color: #2c2c2c;
  margin-bottom: 32rpx;
  text-align: center;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24rpx;
}

.feature-item {
  text-align: center;
}

.feature-icon-wrapper {
  width: 96rpx;
  height: 96rpx;
  margin: 0 auto 16rpx;
  border-radius: 24rpx;
  background: linear-gradient(135deg, #f9f7f5, #f0eeeb);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
}

.feature-icon {
  width: 48rpx;
  height: 48rpx;
  background-color: #3a3630;
}

.feature-label {
  display: block;
  font-size: 24rpx;
  color: #666;
  font-weight: 500;
}

/* 引导登录卡片 */
.login-guide-card {
  background: linear-gradient(135deg, #d4b98c 0%, #b89968 50%, #8b7d6b 100%);
  border-radius: 32rpx;
  padding: 40rpx;
  margin: 32rpx 0;
  box-shadow: 0 12rpx 40rpx rgba(212, 185, 140, 0.4);
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: all 0.3s;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -50rpx;
    width: 300rpx;
    height: 300rpx;
    background: radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, transparent 70%);
    border-radius: 50%;
  }

  &:active {
    transform: scale(0.98);
    box-shadow: 0 8rpx 32rpx rgba(212, 185, 140, 0.35);
  }
}

.guide-content {
  flex: 1;
  position: relative;
  z-index: 1;
}

.guide-title {
  display: block;
  font-size: 36rpx;
  font-weight: bold;
  color: white;
  margin-bottom: 12rpx;
  text-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.15);
}

.guide-subtitle {
  display: block;
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.5;
}

.guide-action {
  position: relative;
  z-index: 1;
}

.guide-btn {
  display: block;
  padding: 16rpx 32rpx;
  background: rgba(255, 255, 255, 0.25);
  border-radius: 48rpx;
  font-size: 28rpx;
  font-weight: bold;
  color: white;
  backdrop-filter: blur(10rpx);
}

.profile-header {
  padding: 48rpx 32rpx 32rpx;
}

/* 个人信息卡片 */
.profile-card {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(20rpx);
  border-radius: 32rpx;
  padding: 40rpx;
  margin-bottom: 24rpx;
  box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.1);
}

.profile-info {
  display: flex;
  align-items: center;
  gap: 32rpx;
}

.avatar-large {
  position: relative;
  width: 136rpx;
  height: 136rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.4), rgba(255, 255, 255, 0.2));
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.15);
  border: 4rpx solid rgba(255, 255, 255, 0.3);
}

.avatar-text {
  color: white;
  font-size: 56rpx;
  font-weight: bold;
  text-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.2);
}

.avatar-badge {
  position: absolute;
  bottom: -4rpx;
  right: -4rpx;
  width: 48rpx;
  height: 48rpx;
  background: #3a3630;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 3rpx solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.2);
}

.badge-icon {
  width: 20rpx;
  height: 20rpx;
  background-color: white;
}

.profile-details {
  color: white;
  flex: 1;
}

.name-wrapper {
  display: flex;
  align-items: center;
  gap: 16rpx;
  margin-bottom: 12rpx;
}

.profile-name {
  font-size: 44rpx;
  font-weight: bold;
  text-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.15);
}

.level-badge-small {
  padding: 4rpx 16rpx;
  border-radius: 24rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.level-text-small {
  font-size: 22rpx;
  font-weight: bold;
  color: white;
}

.profile-phone {
  display: block;
  font-size: 26rpx;
  opacity: 0.95;
  margin-bottom: 16rpx;
}

.profile-tags {
  display: flex;
  gap: 12rpx;
  flex-wrap: wrap;
}

.tag {
  padding: 6rpx 20rpx;
  background: rgba(255, 255, 255, 0.25);
  border-radius: 24rpx;
  font-size: 22rpx;
  color: white;
  backdrop-filter: blur(10rpx);

  &.verified {
    background: rgba(115, 139, 112, 0.9);
  }
}

/* 数据卡片 */
.stats-card {
  background: white;
  border-radius: 32rpx;
  padding: 32rpx;
  box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.08);
}

.stats-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24rpx;
}

.stats-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #2c2c2c;
}

.stats-more {
  font-size: 24rpx;
  color: #999;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16rpx;
}

.stat-item {
  text-align: center;
  padding: 24rpx 16rpx;
  background: #f9f7f5;
  border-radius: 20rpx;
  transition: all 0.3s;

  &.clickable:active {
    transform: scale(0.95);
    background: #f0eeeb;
  }
}

.stat-icon-wrapper {
  width: 72rpx;
  height: 72rpx;
  margin: 0 auto 12rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;

  &.primary {
    background: linear-gradient(135deg, #d4b98c, #c8a875);
  }

  &.warning {
    background: linear-gradient(135deg, #ffd700, #ffb700);
  }

  &.success {
    background: linear-gradient(135deg, #738b70, #5f7a5d);
  }
}

.stat-icon {
  width: 36rpx;
  height: 36rpx;
  background-color: white;
}

.stat-value {
  display: block;
  font-size: 48rpx;
  font-weight: bold;
  margin-bottom: 8rpx;
  color: #2c2c2c;
}

.stat-label {
  display: block;
  font-size: 22rpx;
  color: #999;
  font-weight: 500;
}

.container {
  padding: 0 32rpx 32rpx;
}

/* 钱包卡片优化 */
.wallet-card {
  margin-bottom: 24rpx;
  border-radius: 32rpx;
  overflow: hidden;
  box-shadow: 0 8rpx 32rpx rgba(139, 125, 107, 0.2);
  transition: all 0.3s;

  &:active {
    transform: scale(0.98);
  }
}

.wallet-bg {
  background: linear-gradient(135deg, #3a3630 0%, #5a524a 100%);
  padding: 40rpx;
}

.wallet-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32rpx;
}

.wallet-title-wrapper {
  display: flex;
  align-items: center;
  gap: 12rpx;
}

.wallet-icon {
  width: 36rpx;
  height: 36rpx;
  background-color: #ffd700;
}

.wallet-title {
  font-size: 32rpx;
  font-weight: bold;
  color: white;
}

.wallet-arrow {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.7);
}

.wallet-balance {
  display: flex;
  align-items: center;
}

.balance-item {
  flex: 1;
  text-align: center;
}

.balance-label {
  display: block;
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 16rpx;
}

.balance-value {
  display: block;
  font-size: 52rpx;
  font-weight: bold;
  color: #ffd700;
  text-shadow: 0 2rpx 8rpx rgba(255, 215, 0, 0.3);

  &.secondary {
    color: white;
    text-shadow: none;
  }
}

.balance-divider {
  width: 2rpx;
  height: 80rpx;
  background: rgba(255, 255, 255, 0.2);
}

/* Section Header */
.section-header {
  padding: 32rpx 0 16rpx;
}

.section-title-text {
  font-size: 28rpx;
  font-weight: bold;
  color: #2c2c2c;
  padding-left: 16rpx;
  border-left: 6rpx solid #3a3630;
}

/* 快捷功能区 */
.quick-actions {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24rpx;
  margin-bottom: 24rpx;
}

.quick-action-item {
  text-align: center;
  padding: 24rpx 16rpx;
  background: white;
  border-radius: 24rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
  transition: all 0.3s;

  &:active {
    transform: translateY(-4rpx);
    box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.12);
  }
}

.action-icon-bg {
  width: 88rpx;
  height: 88rpx;
  margin: 0 auto 16rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;

  &.primary {
    background: linear-gradient(135deg, #d4b98c, #c8a875);
  }

  &.warning {
    background: linear-gradient(135deg, #ffd700, #ffb700);
  }

  &.success {
    background: linear-gradient(135deg, #738b70, #5f7a5d);
  }

  &.info {
    background: linear-gradient(135deg, #6ba3d4, #5890c2);
  }
}

.action-icon {
  width: 40rpx;
  height: 40rpx;
  background-color: white;
}

.action-label {
  display: block;
  font-size: 22rpx;
  color: #2c2c2c;
  font-weight: 500;
}

/* 菜单区域 */
.menu-section {
  background: white;
  border-radius: 20rpx;
  overflow: hidden;
  margin-bottom: 24rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.04);
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 28rpx 32rpx;
  border-bottom: 1rpx solid #f5f3f0;
  transition: background 0.2s;

  &:last-child {
    border-bottom: none;
  }

  &:active {
    background: #f9f7f5;
  }
}

.menu-icon-wrapper {
  width: 72rpx;
  height: 72rpx;
  background: #f9f7f5;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 24rpx;
}

.menu-icon {
  width: 36rpx;
  height: 36rpx;
  background-color: #3a3630;
}

.menu-label {
  flex: 1;
  font-size: 28rpx;
  color: #2c2c2c;
  font-weight: 500;
}

.status-badge {
  padding: 6rpx 20rpx;
  background: #f0eeeb;
  border-radius: 24rpx;
  margin-right: 16rpx;

  &.verified {
    background: rgba(115, 139, 112, 0.15);
  }
}

.status-text {
  font-size: 24rpx;
  color: #999;

  .verified & {
    color: #738b70;
    font-weight: 500;
  }
}

.menu-value {
  font-size: 24rpx;
  color: #999;
  margin-right: 16rpx;
}

.menu-arrow {
  color: #d0ccc8;
  font-size: 32rpx;
  font-weight: 300;
}

/* 邀请推广卡片 */
.invite-promo-card {
  background: linear-gradient(135deg, #d4b98c 0%, #b89968 50%, #8b7d6b 100%);
  border-radius: 32rpx;
  padding: 40rpx;
  margin-bottom: 32rpx;
  box-shadow: 0 12rpx 40rpx rgba(212, 185, 140, 0.4);
  position: relative;
  overflow: hidden;
  transition: all 0.3s;

  &::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -50rpx;
    width: 300rpx;
    height: 300rpx;
    background: radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, transparent 70%);
    border-radius: 50%;
  }

  &:active {
    transform: scale(0.98);
    box-shadow: 0 8rpx 32rpx rgba(212, 185, 140, 0.35);
  }
}

.promo-header {
  display: flex;
  align-items: center;
  gap: 16rpx;
  margin-bottom: 28rpx;
  position: relative;
  z-index: 1;
}

.promo-icon {
  font-size: 48rpx;
  animation: bounce 2s infinite;
}

@keyframes bounce {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-8rpx);
  }
}

.promo-title {
  flex: 1;
  font-size: 32rpx;
  font-weight: bold;
  color: white;
  text-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.15);
}

.promo-content {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
  margin-bottom: 28rpx;
  position: relative;
  z-index: 1;
}

.promo-benefit {
  display: flex;
  align-items: center;
  gap: 16rpx;
  background: rgba(255, 255, 255, 0.15);
  padding: 16rpx 20rpx;
  border-radius: 16rpx;
  backdrop-filter: blur(10rpx);
}

.benefit-icon {
  width: 32rpx;
  height: 32rpx;
  background-color: white;
}

.benefit-text {
  font-size: 26rpx;
  color: white;
  font-weight: 500;
}

.benefit-highlight {
  font-weight: bold;
  font-size: 36rpx;
  color: #ffd700;
  text-shadow: 0 2rpx 8rpx rgba(255, 215, 0, 0.4);
}

.promo-action {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 8rpx;
  padding: 16rpx 24rpx;
  background: rgba(255, 255, 255, 0.25);
  border-radius: 48rpx;
  align-self: flex-end;
  position: relative;
  z-index: 1;
}

.action-text {
  font-size: 28rpx;
  font-weight: bold;
  color: white;
}

.action-arrow {
  font-size: 28rpx;
  color: white;
}

/* 退出登录按钮 */
.btn-logout {
  width: 100%;
  background: white;
  color: #946a6a;
  border: 2rpx solid #e8d5d5;
  border-radius: 48rpx;
  font-size: 30rpx;
  font-weight: 500;
  margin: 48rpx 0 0;
  transition: all 0.3s;

  &:active {
    background: #fef8f8;
    border-color: #946a6a;
  }
}
</style>
