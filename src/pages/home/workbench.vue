<template>
  <view class="workbench-page">
    <view class="container">
      <!-- 未登录状态 -->
      <view v-if="!userStore.isLoggedIn" class="guest-prompt">
        <view class="guest-icon i-mdi-hand-wave"></view>
        <text class="guest-title">欢迎来到掌灯私宴</text>
        <text class="guest-desc">登录后即可查看订单、接单赚钱</text>
        <button class="btn btn-primary btn-large" @click="handleLogin">立即登录</button>
        <button class="btn btn-outline btn-large" @click="handleServiceCenter">了解平台</button>
      </view>

      <!-- 已登录状态 -->
      <template v-else>
        <view class="user-card">
          <view class="user-card-bg"></view>
          <view class="user-card-overlay"></view>
          <view class="user-info">
            <view class="avatar avatar-large">
              <image
                v-if="userStore.userInfo?.profile?.professionalPhoto"
                :src="userStore.userInfo.profile.professionalPhoto"
                class="avatar-img"
                mode="aspectFill"
              />
              <text v-else class="avatar-text">{{ userInitial }}</text>
            </view>
            <view class="user-details">
              <text class="user-name"
                >{{
                  userStore.userInfo?.userAuth?.name || userStore.userInfo?.chef?.chefName || '用户'
                }}
                的工作台</text
              >
              <text
                class="user-level"
                :style="{ color: levelColor }"
                v-if="userStore.userInfo?.chef"
              >
                {{ userStore.level || 'V1' }} ·
                {{ userStore.userInfo?.chef?.chefLevelName || '初级厨师' }}
              </text>
              <text class="user-motto">简单的事重复做，追求细节用心做好每道菜</text>
            </view>
          </view>
        </view>

        <view class="todo-section">
          <view class="section-header-with-action">
            <text class="section-title">待办事项</text>
          </view>
          <view class="todo-grid">
            <!-- 待接订单 -->
            <view
              class="todo-item todo-item-primary"
              @click="handleNavigate('/subPackages/order/order-list')"
              :class="{ 'todo-item-urgent': pendingOrdersCount > 0 }"
            >
              <view class="todo-item-bg"></view>
              <view class="todo-item-content">
                <view class="todo-icon-wrapper">
                  <view class="todo-icon i-carbon-document"></view>
                </view>
                <text class="todo-count">{{ pendingOrdersCount }}</text>
                <text class="todo-label">待接订单</text>
              </view>
              <view v-if="pendingOrdersCount > 0" class="todo-pulse"></view>
            </view>

            <!-- 进行中 -->
            <view
              class="todo-item todo-item-success"
              @click="handleNavigate('/subPackages/order/order-list?tab=accepted')"
            >
              <view class="todo-item-bg"></view>
              <view class="todo-item-content">
                <view class="todo-icon-wrapper">
                  <view class="todo-icon i-carbon-renew"></view>
                </view>
                <text class="todo-count">{{ inProgressCount }}</text>
                <text class="todo-label">进行中</text>
              </view>
            </view>

            <!-- 消息 -->
            <view class="todo-item todo-item-message" @click="handleMessageClick">
              <view class="todo-item-bg"></view>
              <view class="todo-item-content">
                <view class="todo-icon-wrapper">
                  <view class="todo-icon i-carbon-chat"></view>
                  <view v-if="messageStore.unreadCount > 0" class="todo-badge">
                    {{ messageStore.unreadCount > 99 ? '99+' : messageStore.unreadCount }}
                  </view>
                </view>
                <text class="todo-count">{{ messageStore.unreadCount }}</text>
                <text class="todo-label">新消息</text>
              </view>
            </view>
          </view>
        </view>

        <view class="orders-section">
          <view class="section-header">
            <text class="section-title">今日订单</text>
            <text class="section-more" @click="handleNavigate('/subPackages/order/order-list')"
              >查看全部 →</text
            >
          </view>

          <view v-if="orderStore.pendingOrders.length > 0" class="orders-list">
            <OrderCard
              v-for="order in orderStore.pendingOrders.slice(0, 3)"
              :key="order.id"
              :order="order"
              @click="handleOrderClick(order.id)"
              @accept="handleAcceptOrder"
            />
          </view>
          <view v-else class="empty">
            <view class="empty-icon i-carbon-mail-all"></view>
            <text class="empty-text">暂无待接订单</text>
          </view>
        </view>
      </template>
    </view>
    <custom-tab-bar />
  </view>
</template>

<script setup lang="ts">
import { onMounted, computed } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { useUserStore } from '@/stores/user'
import { useOrderStore } from '@/stores/order'
import { useInvitationStore } from '@/stores/invitation'
import { useMessageStore } from '@/stores/message'
import { useTabbarStore } from '@/stores/tabbar'
import { getLevelColor } from '@/utils/format-helpers'
import OrderCard from '@/components/order-card/order-card.vue'

const userStore = useUserStore()
const orderStore = useOrderStore()
const invitationStore = useInvitationStore()
const messageStore = useMessageStore()
const tabbarStore = useTabbarStore()

// 设置当前页为选中状态
onShow(async () => {
  tabbarStore.setSelectedIndex(0)
  // 已登录用户刷新用户信息（获取最新审核状态等）
  if (userStore.isLoggedIn) {
    await userStore.refreshUserInfo()
  }
})

const userInitial = computed(() => {
  const name = userStore.userInfo?.userAuth?.name || userStore.userInfo?.chef?.chefName || '用户'
  return name.charAt(0)
})

const levelColor = computed(() => getLevelColor(userStore.level))

const pendingOrdersCount = computed(() => orderStore.pendingOrders.length)
const inProgressCount = computed(() => orderStore.acceptedOrders.length)

const handleNavigate = (url: string) => {
  uni.navigateTo({ url })
}

const handleLogin = () => {
  uni.navigateTo({
    url: '/pages/auth/login'
  })
}

const handleServiceCenter = () => {
  uni.switchTab({
    url: '/pages/service/service-center'
  })
}

const handleMessageClick = () => {
  uni.navigateTo({
    url: '/subPackages/message/message-center'
  })
}

const handleOrderClick = (orderId: string) => {
  uni.navigateTo({
    url: `/subPackages/order/order-detail?id=${orderId}`
  })
}

onMounted(async () => {
  if (userStore.isLoggedIn) {
    await Promise.all([
      orderStore.loadOrders(),
      invitationStore.loadInvitations(),
      messageStore.loadMessages()
    ])
  }
})

const handleAcceptOrder = async (orderId: string) => {
  uni.showModal({
    title: '确认接单',
    content: '接单后请按时完成服务',
    success: async (res) => {
      if (res.confirm) {
        try {
          await orderStore.acceptOrder(orderId)
          uni.showToast({
            title: '接单成功',
            icon: 'success'
          })
        } catch (error) {
          uni.showToast({
            title: '接单失败',
            icon: 'none'
          })
        }
      }
    }
  })
}
</script>

<style scoped lang="scss">
.workbench-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #3a3630 0%, #f9f7f5 400rpx);
  padding-bottom: 120rpx;
}

.container {
  padding: 0 32rpx;
}

.guest-prompt {
  text-align: center;
  padding: 64rpx 32rpx;
  background-color: white;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
}

.guest-icon {
  width: 128rpx;
  height: 128rpx;
  margin-bottom: 32rpx;
  background-color: #3a3630;
}

.guest-title {
  font-size: 40rpx;
  font-weight: bold;
  color: #2c2c2c;
  margin-bottom: 24rpx;
  display: block;
}

.guest-desc {
  font-size: 28rpx;
  color: #999;
  margin-bottom: 48rpx;
  line-height: 1.6;
  display: block;
}

.guest-prompt .btn {
  width: 100%;
  margin-bottom: 24rpx;
  padding: 28rpx;
  border-radius: 48rpx;
  font-size: 28rpx;
  font-weight: 500;
  border: none;

  &.btn-primary {
    background: #3a3630;
    color: white;
  }

  &.btn-outline {
    background: white;
    color: #3a3630;
    border: 2rpx solid #3a3630;
  }

  &:last-child {
    margin-bottom: 0;
  }
}

.user-card {
  position: relative;
  padding: 48rpx 0;
  margin: 0 -32rpx 32rpx;
  overflow: hidden;
}

.user-card-bg {
  position: absolute;
  top: -100rpx;
  left: 0;
  right: 0;
  height: 400rpx;
  background-image: url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800');
  background-size: cover;
  background-position: center;
  z-index: 0;
}

.user-card-overlay {
  position: absolute;
  top: -100rpx;
  left: 0;
  right: 0;
  height: 400rpx;
  background: linear-gradient(
    135deg,
    rgba(139, 125, 107, 0.85) 0%,
    rgba(212, 185, 140, 0.75) 50%,
    rgba(139, 125, 107, 0.85) 100%
  );
  z-index: 1;
}

.user-info {
  position: relative;
  display: flex;
  align-items: center;
  gap: 24rpx;
  padding: 0 32rpx;
  z-index: 2;
}

.avatar {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40rpx;
  font-weight: bold;
  overflow: hidden;
  border: 6rpx solid rgba(255, 255, 255, 0.5);
}

.avatar-img {
  width: 100%;
  height: 100%;
}

.avatar-text {
  color: white;
}

.user-details {
  flex: 1;
}

.user-name {
  font-size: 36rpx;
  font-weight: 600;
  color: white;
  margin-bottom: 8rpx;
  display: block;
}

.user-level {
  font-size: 24rpx;
  opacity: 0.9;
  display: block;
  margin-bottom: 8rpx;
}

.user-motto {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.85);
  font-style: italic;
  line-height: 1.6;
  display: block;
}

.section-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #2c2c2c;
  margin-bottom: 8rpx;
  display: block;
}

.section-subtitle {
  font-size: 24rpx;
  color: #999;
  display: block;
}

.section-header-with-action {
  margin-bottom: 32rpx;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32rpx;
}

.section-more {
  font-size: 24rpx;
  color: #999;
}

.todo-section {
  margin-bottom: 48rpx;
}

.todo-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20rpx;
}

.todo-item {
  position: relative;
  aspect-ratio: 1;
  border-radius: 24rpx;
  overflow: visible;
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);

  &:active {
    transform: scale(0.95);
  }
}

// 外层光晕
.todo-item::before {
  content: '';
  position: absolute;
  inset: -4rpx;
  border-radius: 26rpx;
  background: inherit;
  filter: blur(12rpx);
  opacity: 0.4;
  z-index: -1;
  transition: opacity 0.3s ease;
}

.todo-item:active::before {
  opacity: 0.6;
}

// 渐变背景层
.todo-item-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  border-radius: 24rpx;
  z-index: 0;
  overflow: hidden;
}

// 背景装饰纹理
.todo-item-bg::after {
  content: '';
  position: absolute;
  top: -50%;
  right: -20%;
  width: 200rpx;
  height: 200rpx;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, transparent 70%);
  border-radius: 50%;
}

// 待接订单 - 深邃咖啡金（Coffee & Gold）
.todo-item-primary .todo-item-bg {
  background: linear-gradient(135deg, #5a4a3a 0%, #7d6854 50%, #9d8670 100%);
}

// 进行中 - 奶油焦糖（Caramel Cream）
.todo-item-success .todo-item-bg {
  background: linear-gradient(135deg, #c9a86a 0%, #dcc199 50%, #f0ddbf 100%);
}

// 消息 - 雅致玫瑰金（Rose Gold）
.todo-item-message .todo-item-bg {
  background: linear-gradient(135deg, #b8917c 0%, #d4b39e 50%, #e8d3c3 100%);
}

// 紧急状态 - 琥珀橙金（Amber Glow）
.todo-item-urgent .todo-item-bg {
  background: linear-gradient(135deg, #d4965a 0%, #e8b67a 50%, #f5d4a0 100%);
  animation: urgent-glow 2s ease-in-out infinite;
}

@keyframes urgent-glow {
  0%,
  100% {
    box-shadow: 0 0 20rpx rgba(210, 131, 74, 0.4);
  }
  50% {
    box-shadow: 0 0 40rpx rgba(210, 131, 74, 0.6);
  }
}

// 内容层
.todo-item-content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8rpx;
  height: 100%;
  padding: 24rpx 12rpx;
  text-align: center;
}

// 图标容器
.todo-icon-wrapper {
  position: relative;
  width: 88rpx;
  height: 88rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.35), rgba(255, 255, 255, 0.15));
  border-radius: 22rpx;
  backdrop-filter: blur(10rpx);
  border: 2rpx solid rgba(255, 255, 255, 0.5);
  box-shadow:
    0 8rpx 24rpx rgba(0, 0, 0, 0.12),
    inset 0 2rpx 4rpx rgba(255, 255, 255, 0.6),
    inset 0 -2rpx 4rpx rgba(0, 0, 0, 0.1);
  margin-bottom: 8rpx;
  transition: transform 0.3s ease;
}

.todo-item:active .todo-icon-wrapper {
  transform: scale(0.9);
}

.todo-icon {
  width: 48rpx;
  height: 48rpx;
  background-color: white;
}

// 徽章
.todo-badge {
  position: absolute;
  top: -8rpx;
  right: -8rpx;
  min-width: 36rpx;
  height: 36rpx;
  padding: 0 8rpx;
  background: linear-gradient(135deg, #ff6b4a 0%, #ee5a3c 100%);
  border-radius: 18rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20rpx;
  font-weight: 700;
  color: white;
  border: 3rpx solid white;
  box-shadow:
    0 4rpx 12rpx rgba(255, 90, 60, 0.45),
    0 0 0 2rpx rgba(255, 90, 60, 0.2);
  animation: badge-pop 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

@keyframes badge-pop {
  0% {
    transform: scale(0) rotate(-180deg);
  }
  50% {
    transform: scale(1.2) rotate(10deg);
  }
  100% {
    transform: scale(1) rotate(0deg);
  }
}

.todo-count {
  font-size: 52rpx;
  font-weight: 800;
  color: white;
  line-height: 1;
  text-shadow:
    0 3rpx 8rpx rgba(58, 54, 48, 0.3),
    0 1rpx 2rpx rgba(0, 0, 0, 0.2);
  letter-spacing: -2rpx;
  display: block;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui;
}

.todo-label {
  font-size: 22rpx;
  color: rgba(255, 255, 255, 0.98);
  font-weight: 600;
  text-shadow: 0 2rpx 4rpx rgba(58, 54, 48, 0.25);
  display: block;
  white-space: nowrap;
  letter-spacing: 0.5rpx;
}

// 脉动效果
.todo-pulse {
  position: absolute;
  top: -6rpx;
  left: -6rpx;
  right: -6rpx;
  bottom: -6rpx;
  border-radius: 28rpx;
  border: 3rpx solid rgba(255, 255, 255, 0.7);
  z-index: 2;
  pointer-events: none;
  animation: pulse-wave 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes pulse-wave {
  0% {
    transform: scale(1);
    opacity: 0.8;
  }
  50% {
    transform: scale(1.05);
    opacity: 0.4;
  }
  100% {
    transform: scale(1);
    opacity: 0.8;
  }
}

.orders-section {
  margin-bottom: 48rpx;
}

.orders-list {
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}

.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 160rpx 0;
  background: white;
  border-radius: 24rpx;
}

.empty-icon {
  width: 128rpx;
  height: 128rpx;
  margin-bottom: 32rpx;
  background-color: #999;
  opacity: 0.5;
}

.empty-text {
  font-size: 28rpx;
  color: #999;
}
</style>
