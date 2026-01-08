<template>
  <view class="service-center-page">
    <view class="container">
      <!-- Banner 轮播区 -->
      <view class="banner-section">
        <swiper
          class="banner-swiper"
          :indicator-dots="true"
          :autoplay="true"
          :interval="4000"
          :duration="500"
          indicator-color="rgba(255,255,255,0.5)"
          indicator-active-color="#fff"
        >
          <swiper-item @click="handleChefClick">
            <view class="banner-item chef-banner">
              <view class="banner-overlay"></view>
              <view class="banner-content">
                <text class="banner-title">失业厨师看过来!</text>
                <text class="banner-desc">入驻掌灯私宴,接单上门私宴</text>
                <text class="banner-desc">时间自由赚报酬</text>
                <view class="banner-tag">
                  <text>点击了解详情</text>
                </view>
              </view>
            </view>
          </swiper-item>

          <swiper-item @click="handleServerClick">
            <view class="banner-item server-banner">
              <view class="banner-overlay"></view>
              <view class="banner-content">
                <text class="banner-title">灵活接单!</text>
                <text class="banner-desc">服务员入驻掌灯私宴,上门私宴服务</text>
                <text class="banner-desc">多劳多得</text>
                <view class="banner-tag">
                  <text>点击了解详情</text>
                </view>
              </view>
            </view>
          </swiper-item>
        </swiper>
      </view>

      <!-- 应用入口区 -->
      <view class="entry-section">
        <!-- 核心功能区 -->
        <view class="section-group">
          <view class="section-title">
            <text class="title-text">入驻服务</text>
            <view class="title-line"></view>
          </view>
          <view class="entry-grid primary-grid">
            <view class="entry-card primary-card" @click="handleChefClick">
              <view class="entry-icon chef-icon">
                <view class="i-mdi-chef-hat icon-inner"></view>
              </view>
              <view class="entry-info">
                <text class="entry-title">厨师入驻</text>
                <text class="entry-desc">灵活接单 自由赚钱</text>
              </view>
            </view>

            <view class="entry-card primary-card" @click="handleServerClick">
              <view class="entry-icon server-icon">
                <view class="i-mdi-room-service icon-inner"></view>
              </view>
              <view class="entry-info">
                <text class="entry-title">服务员入驻</text>
                <text class="entry-desc">上门服务 多劳多得</text>
              </view>
            </view>
          </view>
        </view>

        <!-- 增值服务区 -->
        <view class="section-group">
          <view class="section-title">
            <text class="title-text">增值服务</text>
            <view class="title-line"></view>
          </view>
          <view class="entry-grid secondary-grid">
            <view class="entry-card secondary-card" @click="handleInviteClick">
              <view class="card-badge">赚钱</view>
              <view class="entry-icon invite-icon">
                <view class="i-carbon-gift icon-inner"></view>
              </view>
              <text class="entry-title">邀请中心</text>
              <text class="entry-desc">邀请好友,赚10元/人</text>
            </view>

            <view class="entry-card secondary-card" @click="handleTrialClick">
              <view class="card-badge">升级</view>
              <view class="entry-icon trial-icon">
                <view class="i-carbon-restaurant icon-inner"></view>
              </view>
              <text class="entry-title">试菜试岗</text>
              <text class="entry-desc">申请试岗,提升等级</text>
            </view>

            <view class="entry-card secondary-card" @click="handlePlatformClick">
              <view class="entry-icon intro-icon">
                <view class="i-carbon-information icon-inner"></view>
              </view>
              <text class="entry-title">平台介绍</text>
              <text class="entry-desc">了解平台优势</text>
            </view>

            <view class="entry-card secondary-card" @click="handleHelpClick">
              <view class="entry-icon help-icon">
                <view class="i-carbon-help icon-inner"></view>
              </view>
              <text class="entry-title">帮助中心</text>
              <text class="entry-desc">常见问题解答</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 订单展示区 -->
      <view class="orders-showcase">
        <view class="showcase-tabs">
          <view
            class="tab-item"
            :class="{ active: activeTab === 'chef' }"
            @click="activeTab = 'chef'"
          >
            <view class="tab-icon i-mdi-chef-hat"></view>
            <text class="tab-label">找厨师</text>
            <text class="tab-count">{{ chefOrders.length }}</text>
          </view>
          <view
            class="tab-item"
            :class="{ active: activeTab === 'server' }"
            @click="activeTab = 'server'"
          >
            <view class="tab-icon i-mdi-room-service"></view>
            <text class="tab-label">找服务员</text>
            <text class="tab-count">{{ serverOrders.length }}</text>
          </view>
        </view>

        <view class="tab-content">
          <view v-if="currentOrders.length > 0" class="orders-list">
            <OrderCard
              v-for="order in currentOrders.slice(0, 5)"
              :key="order.id"
              :order="order"
              :readonly="true"
              @click="handleOrderClick(order.id)"
            />
          </view>
          <view v-else class="empty-orders">
            <view class="empty-icon i-carbon-document"></view>
            <text class="empty-text">暂无{{ activeTab === 'chef' ? '厨师' : '服务员' }}订单</text>
          </view>
        </view>

        <!-- 联系提示 -->
        <view class="contact-notice">
          <view class="contact-icon i-carbon-phone"></view>
          <view class="contact-info">
            <text class="contact-title">对订单感兴趣？</text>
            <text class="contact-phone" @click="handleCallPhone">客服电话：400-123-4567</text>
          </view>
        </view>
      </view>

      <!-- 底部须知区 -->
      <view class="notice-section">
        <view class="notice-header">
          <text class="notice-badge">重要提醒</text>
          <text class="notice-main-title">入驻须知</text>
        </view>

        <view class="notice-items">
          <view class="notice-item">
            <text class="item-icon">✓</text>
            <view class="item-content">
              <text class="item-title">实名认证</text>
              <text class="item-desc">需上传身份证并完成人脸核验</text>
            </view>
          </view>

          <view class="notice-item">
            <text class="item-icon">✓</text>
            <view class="item-content">
              <text class="item-title">资料审核</text>
              <text class="item-desc">1-2个工作日内完成审核</text>
            </view>
          </view>

          <view class="notice-item">
            <text class="item-icon">✓</text>
            <view class="item-content">
              <text class="item-title">信息保护</text>
              <text class="item-desc">所有信息加密存储，仅用于审核</text>
            </view>
          </view>
        </view>

        <view class="notice-footer" @click="showRules">
          <text class="footer-text">查看完整入驻规则</text>
          <text class="footer-arrow">→</text>
        </view>
      </view>
    </view>
    <custom-tab-bar />
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { useUserStore } from '@/stores/user'
import { useOrderStore } from '@/stores/order'
import { useTabbarStore } from '@/stores/tabbar'
import OrderCard from '@/components/order-card/order-card.vue'

const userStore = useUserStore()
const orderStore = useOrderStore()
const tabbarStore = useTabbarStore()

// 设置当前页为选中状态
onShow(async () => {
  tabbarStore.setSelectedIndex(1)
  // 已登录用户刷新用户信息（获取最新审核状态等）
  if (userStore.isLoggedIn) {
    await userStore.refreshUserInfo()
  }
})

const activeTab = ref<'chef' | 'server'>('chef')

// 筛选未接单的订单
const chefOrders = computed(() => {
  return orderStore.orders.filter((order) => order.status === 'pending')
})

const serverOrders = computed(() => {
  return orderStore.orders.filter((order) => order.status === 'pending')
})

// 当前显示的订单
const currentOrders = computed(() => {
  return activeTab.value === 'chef' ? chefOrders.value : serverOrders.value
})

// 检查登录状态并执行操作
const checkLoginAndExecute = (action: () => void) => {
  if (!userStore.isLoggedIn) {
    uni.showModal({
      title: '提示',
      content: '请先登录',
      success: (res) => {
        if (res.confirm) {
          uni.navigateTo({
            url: '/pages/auth/login'
          })
        }
      }
    })
  } else {
    action()
  }
}

const handleInviteClick = () => {
  checkLoginAndExecute(() => {
    uni.navigateTo({
      url: '/subPackages/invite/invite-center'
    })
  })
}

const handleChefClick = () => {
  checkLoginAndExecute(() => {
    if (userStore.userInfo?.chef) {
      // 已入驻，检查是否可以接单
      if (userStore.canTakeOrders) {
        uni.showToast({
          title: '您已完成入驻，可以开始接单了！',
          icon: 'none'
        })
        setTimeout(() => {
          uni.navigateTo({
            url: '/subPackages/order/order-list'
          })
        }, 1500)
      } else {
        // 不能接单，显示原因
        uni.showToast({
          title: userStore.getCannotTakeOrderReason,
          icon: 'none',
          duration: 2500
        })
      }
    } else {
      uni.navigateTo({
        url: '/subPackages/service/chef-advantages'
      })
    }
  })
}

const handleServerClick = () => {
  checkLoginAndExecute(() => {
    if (userStore.userInfo?.chef) {
      // 已入驻，检查是否可以接单
      if (userStore.canTakeOrders) {
        uni.showToast({
          title: '您已完成入驻，可以开始接单了！',
          icon: 'none'
        })
        setTimeout(() => {
          uni.navigateTo({
            url: '/subPackages/order/order-list'
          })
        }, 1500)
      } else {
        // 不能接单，显示原因
        uni.showToast({
          title: userStore.getCannotTakeOrderReason,
          icon: 'none',
          duration: 2500
        })
      }
    } else {
      uni.navigateTo({
        url: '/subPackages/service/server-advantages'
      })
    }
  })
}

const handleTrialClick = () => {
  checkLoginAndExecute(() => {
    uni.navigateTo({
      url: '/subPackages/service/trial-application'
    })
  })
}

const handlePlatformClick = () => {
  uni.navigateTo({
    url: '/subPackages/service/platform-intro'
  })
}

const handleHelpClick = () => {
  uni.navigateTo({
    url: '/subPackages/service/help-center'
  })
}

const showRules = () => {
  uni.showModal({
    title: '入驻规则说明',
    content:
      '1. 实名认证要求\n需上传身份证正反面、完成人脸核验、确保信息真实有效\n\n2. 资料审核标准\n厨师需上传真实菜品图片、服务员如实填写服务经验、平台1-2个工作日内完成审核\n\n3. 信息安全保障\n所有个人信息加密存储、仅用于平台审核和订单匹配、严格遵守隐私保护政策',
    showCancel: false
  })
}

const handleOrderClick = (orderId: string) => {
  uni.navigateTo({
    url: `/subPackages/order/order-detail?id=${orderId}`
  })
}

const handleCallPhone = () => {
  uni.makePhoneCall({
    phoneNumber: '400-123-4567'
  })
}

const handleOnlineChat = () => {
  uni.showToast({
    title: '正在连接客服...',
    icon: 'none'
  })
  // TODO: 实现在线客服功能
}
</script>

<style scoped lang="scss">
.service-center-page {
  min-height: 100vh;
  background-color: #f9f7f5;
  padding-bottom: 120rpx;
}

.navbar {
  position: sticky;
  top: 0;
  left: 0;
  right: 0;
  background-color: white;
  border-bottom: 2rpx solid #f0eeeb;
  z-index: 100;
}

.navbar-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 88rpx;
  padding: 0 32rpx;
}

.navbar-title {
  font-size: 34rpx;
  font-weight: 600;
  color: #2c2c2c;
  flex: 1;
  text-align: center;
  letter-spacing: 0.5rpx;
}

.container {
  padding: 32rpx;
}

.banner-section {
  margin-bottom: 64rpx;
}

.banner-swiper {
  width: 100%;
  height: 400rpx;
  border-radius: 24rpx;
  overflow: hidden;
}

.banner-item {
  width: 100%;
  height: 100%;
  position: relative;
}

.chef-banner {
  background: linear-gradient(135deg, #ff6b35 0%, #f7931e 100%);
}

.server-banner {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.banner-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.2);
}

.banner-content {
  position: relative;
  z-index: 1;
  padding: 64rpx;
  color: white;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.banner-title {
  font-size: 48rpx;
  font-weight: bold;
  margin-bottom: 20rpx;
  line-height: 1.3;
  letter-spacing: 1rpx;
  text-shadow: 0 4rpx 8rpx rgba(0, 0, 0, 0.3);
  display: block;
}

.banner-desc {
  font-size: 28rpx;
  margin-bottom: 12rpx;
  line-height: 1.5;
  opacity: 0.95;
  text-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.3);
  display: block;
}

.banner-tag {
  position: absolute;
  bottom: 32rpx;
  right: 32rpx;
  background-color: rgba(255, 255, 255, 0.3);
  padding: 16rpx 36rpx;
  border-radius: 48rpx;
  backdrop-filter: blur(20rpx);
}

.banner-tag text {
  font-size: 26rpx;
  font-weight: 500;
  letter-spacing: 0.5rpx;
}

.entry-section {
  margin-bottom: 64rpx;
}

// 分组容器
.section-group {
  margin-bottom: 48rpx;

  &:last-child {
    margin-bottom: 0;
  }
}

// 分组标题
.section-title {
  display: flex;
  align-items: center;
  margin-bottom: 24rpx;
  gap: 16rpx;
}

.title-text {
  font-size: 32rpx;
  font-weight: 600;
  color: #2c2c2c;
  white-space: nowrap;
}

.title-line {
  flex: 1;
  height: 2rpx;
  background: linear-gradient(to right, rgba(0, 0, 0, 0.1), transparent);
}

// 网格布局
.entry-grid {
  display: grid;
  gap: 20rpx;
}

// 主要服务区 - 横向大卡片
.primary-grid {
  grid-template-columns: repeat(2, 1fr);
}

.primary-card {
  display: flex;
  flex-direction: row;
  align-items: center;
  background: white;
  border-radius: 20rpx;
  padding: 32rpx 24rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);
  transition: all 0.3s;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    width: 120rpx;
    height: 120rpx;
    background: radial-gradient(circle at top right, rgba(255, 255, 255, 0.3), transparent);
    pointer-events: none;
  }

  &:active {
    transform: translateY(-4rpx);
    box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.12);
  }

  .entry-icon {
    width: 96rpx;
    height: 96rpx;
    border-radius: 20rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 20rpx;
    flex-shrink: 0;
    box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);

    .icon-inner {
      width: 52rpx;
      height: 52rpx;
      background-color: white;
    }
  }

  .entry-info {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 8rpx;
  }

  .entry-title {
    font-size: 30rpx;
    font-weight: 600;
    color: #2c2c2c;
    line-height: 1.2;
  }

  .entry-desc {
    font-size: 22rpx;
    color: #999;
    line-height: 1.4;
  }
}

// 次要服务区 - 垂直小卡片
.secondary-grid {
  grid-template-columns: repeat(2, 1fr);
}

.secondary-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: white;
  border-radius: 20rpx;
  padding: 32rpx 20rpx 28rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.06);
  transition: all 0.3s;
  position: relative;
  text-align: center;

  &:active {
    transform: scale(0.96);
  }

  .entry-icon {
    width: 88rpx;
    height: 88rpx;
    border-radius: 18rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 16rpx;

    .icon-inner {
      width: 48rpx;
      height: 48rpx;
      background-color: white;
    }
  }

  .entry-title {
    font-size: 28rpx;
    font-weight: 600;
    color: #2c2c2c;
    margin-bottom: 8rpx;
    line-height: 1.2;
  }

  .entry-desc {
    font-size: 22rpx;
    color: #999;
    line-height: 1.4;
  }
}

// 卡片徽章
.card-badge {
  position: absolute;
  top: 12rpx;
  right: 12rpx;
  background: linear-gradient(135deg, #ff6b35, #f7931e);
  color: white;
  font-size: 20rpx;
  font-weight: 600;
  padding: 6rpx 16rpx;
  border-radius: 20rpx;
  box-shadow: 0 2rpx 8rpx rgba(255, 107, 53, 0.3);
}

// 图标渐变色
.invite-icon {
  background: linear-gradient(135deg, #ff6b35, #f7931e);
}

.chef-icon {
  background: linear-gradient(135deg, #07c160, #38cd7f);
}

.server-icon {
  background: linear-gradient(135deg, #667eea, #764ba2);
}

.trial-icon {
  background: linear-gradient(135deg, #f093fb, #f5576c);
}

.intro-icon {
  background: linear-gradient(135deg, #4facfe, #00f2fe);
}

.help-icon {
  background: linear-gradient(135deg, #43e97b, #38f9d7);
}

.orders-showcase {
  margin-bottom: 64rpx;
}

.showcase-tabs {
  display: flex;
  gap: 24rpx;
  margin-bottom: 32rpx;
  border-bottom: 4rpx solid #f0eeeb;
}

.tab-item {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12rpx;
  padding: 24rpx 32rpx;
  position: relative;
  transition: all 0.3s;
  color: #999;
}

.tab-item.active {
  color: #3a3630;
}

.tab-item.active::after {
  content: '';
  position: absolute;
  bottom: -4rpx;
  left: 0;
  right: 0;
  height: 4rpx;
  background-color: #3a3630;
}

.tab-icon {
  width: 36rpx;
  height: 36rpx;
  background-color: currentColor;
}

.tab-label {
  font-size: 30rpx;
  font-weight: 500;
  line-height: 1.2;
}

.tab-count {
  font-size: 22rpx;
  background-color: #f9f7f5;
  padding: 6rpx 18rpx;
  border-radius: 48rpx;
  min-width: 36rpx;
  text-align: center;
}

.tab-item.active .tab-count {
  background-color: rgba(58, 54, 48, 0.1);
  color: #3a3630;
}

.tab-content {
  margin-bottom: 48rpx;
}

.orders-list {
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}

.empty-orders {
  text-align: center;
  padding: 120rpx 32rpx;
  background-color: white;
  border-radius: 24rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.empty-icon {
  width: 88rpx;
  height: 88rpx;
  margin: 0 auto 20rpx;
  background-color: #999;
  opacity: 0.5;
  display: inline-block;
  vertical-align: middle;
}

.empty-text {
  font-size: 26rpx;
  color: #999;
  line-height: 1.5;
  display: block;
}

// 联系提示区域 - 简洁版
.contact-notice {
  display: flex;
  align-items: center;
  gap: 24rpx;
  background: linear-gradient(135deg, #fef9f5 0%, #fff5eb 100%);
  padding: 28rpx 32rpx;
  border-radius: 20rpx;
  margin-top: 48rpx;
  border: 2rpx solid rgba(212, 185, 140, 0.2);
}

.contact-icon {
  width: 48rpx;
  height: 48rpx;
  flex-shrink: 0;
  background-color: #d4b98c;
}

.contact-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.contact-title {
  font-size: 28rpx;
  font-weight: 600;
  color: #3a3630;
  line-height: 1.3;
}

.contact-phone {
  font-size: 24rpx;
  color: #d4b98c;
  line-height: 1.4;
  text-decoration: underline;
  text-underline-offset: 4rpx;
}

// 底部须知区 - 重新设计
.notice-section {
  background: linear-gradient(135deg, #fff 0%, #f9f7f5 100%);
  border-radius: 24rpx;
  padding: 36rpx 32rpx;
  margin-bottom: 64rpx;
  border: 2rpx solid rgba(0, 0, 0, 0.05);
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.04);
}

.notice-header {
  display: flex;
  align-items: center;
  gap: 16rpx;
  margin-bottom: 28rpx;
  padding-bottom: 20rpx;
  border-bottom: 2rpx solid rgba(0, 0, 0, 0.06);
}

.notice-badge {
  background: linear-gradient(135deg, #ff6b35, #f7931e);
  color: white;
  font-size: 20rpx;
  font-weight: 600;
  padding: 6rpx 16rpx;
  border-radius: 20rpx;
  box-shadow: 0 2rpx 8rpx rgba(255, 107, 53, 0.3);
}

.notice-main-title {
  font-size: 32rpx;
  font-weight: 700;
  color: #2c2c2c;
  letter-spacing: 0.5rpx;
}

.notice-items {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
  margin-bottom: 24rpx;
}

.notice-item {
  display: flex;
  align-items: flex-start;
  gap: 16rpx;
  padding: 20rpx;
  background: white;
  border-radius: 16rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.04);
  transition: all 0.3s;

  &:active {
    transform: scale(0.98);
  }
}

.item-icon {
  width: 32rpx;
  height: 32rpx;
  background: linear-gradient(135deg, #07c160, #38cd7f);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20rpx;
  color: white;
  font-weight: bold;
  flex-shrink: 0;
  margin-top: 4rpx;
}

.item-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6rpx;
}

.item-title {
  font-size: 28rpx;
  font-weight: 600;
  color: #2c2c2c;
  line-height: 1.3;
}

.item-desc {
  font-size: 24rpx;
  color: #999;
  line-height: 1.5;
}

.notice-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8rpx;
  padding: 20rpx;
  background: rgba(58, 54, 48, 0.04);
  border-radius: 16rpx;
  transition: all 0.3s;

  &:active {
    background: rgba(58, 54, 48, 0.08);
  }
}

.footer-text {
  font-size: 26rpx;
  color: #3a3630;
  font-weight: 500;
}

.footer-arrow {
  font-size: 28rpx;
  color: #3a3630;
  transition: transform 0.3s;
}

.notice-footer:active .footer-arrow {
  transform: translateX(4rpx);
}
</style>
