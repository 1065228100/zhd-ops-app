<template>
  <view class="advantages-page">
    <!-- 头部区域 -->
    <view class="hero-section server-hero">
      <text class="hero-icon">🧑‍💼</text>
      <text class="hero-title">成为掌灯私宴服务员</text>
      <text class="hero-subtitle">灵活接单 · 多劳多得 · 专业培训</text>
    </view>

    <view class="container">
      <!-- 优势模块 -->
      <view class="section">
        <view class="section-title">
          <text class="title-icon">✅</text>
          <text>入驻优势</text>
        </view>

        <view class="advantage-list">
          <view class="advantage-item">
            <text class="advantage-icon server-icon">⏰</text>
            <view class="advantage-content">
              <text class="advantage-title">时间灵活</text>
              <text class="advantage-desc">自主选择接单时间,无固定坐班,工作生活两不误</text>
            </view>
          </view>

          <view class="advantage-item">
            <text class="advantage-icon server-icon">💵</text>
            <view class="advantage-content">
              <text class="advantage-title">收益透明</text>
              <text class="advantage-desc">按单结算,多劳多得,收入清晰可见</text>
            </view>
          </view>

          <view class="advantage-item">
            <text class="advantage-icon server-icon">✨</text>
            <view class="advantage-content">
              <text class="advantage-title">无试岗强制</text>
              <text class="advantage-desc">入驻即可接基础订单,无需强制试岗</text>
            </view>
          </view>

          <view class="advantage-item">
            <text class="advantage-icon server-icon">🎁</text>
            <view class="advantage-content">
              <text class="advantage-title">邀请奖励</text>
              <text class="advantage-desc">邀请同行入驻,每成功1人奖励10元,上不封顶</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 注意事项模块 -->
      <view class="section">
        <view class="section-title">
          <text class="title-icon">⚠️</text>
          <text>注意事项</text>
        </view>

        <view class="notice-list">
          <view class="notice-item">
            <text class="notice-number server-number">1</text>
            <view class="notice-content">
              <text class="notice-title">实名认证</text>
              <text class="notice-desc">需上传身份证+人脸核验,确保信息真实</text>
            </view>
          </view>

          <view class="notice-item">
            <text class="notice-number server-number">2</text>
            <view class="notice-content">
              <text class="notice-title">经验填写</text>
              <text class="notice-desc">服务经验需如实填写,影响订单匹配</text>
            </view>
          </view>

          <view class="notice-item">
            <text class="notice-number server-number">3</text>
            <view class="notice-content">
              <text class="notice-title">服务规范</text>
              <text class="notice-desc">需遵守平台服务标准,违规扣减分值</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 操作按钮 -->
      <view class="action-buttons">
        <button class="btn btn-primary btn-large btn-block server-btn" @click="handleApply">
          立即申请入驻
        </button>
        <!-- <button class="btn btn-outline btn-large btn-block mt-md" @click="handleBackToService">
          返回平台服务
        </button> -->
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()

const handleApply = () => {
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
  } else if (userStore.userInfo?.status === 'approved') {
    uni.showToast({
      title: '您已完成入驻,可以开始接单了!',
      icon: 'none'
    })
    uni.switchTab({
      url: '/pages/home/workbench'
    })
  } else {
    // 设置为服务员角色，存储 chefType
    userStore.updateUserInfo({
      role: 'server',
      chefType: 'WAITER'
    })
    uni.navigateTo({
      url: '/pages/auth/role-select'
    })
  }
}

const handleBackToService = () => {
  uni.switchTab({
    url: '/pages/service/service-center'
  })
}
</script>

<style scoped lang="scss">
.advantages-page {
  min-height: 100vh;
  background-color: #f9f7f5;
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

.navbar-back {
  font-size: 48rpx;
  color: #3a3630;
  width: 48rpx;
  cursor: pointer;
}

.navbar-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #2c2c2c;
  flex: 1;
  text-align: center;
}

.hero-section {
  padding: 80rpx 32rpx;
  text-align: center;
  color: white;
}

.server-hero {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.hero-icon {
  font-size: 128rpx;
  margin-bottom: 32rpx;
  display: block;
}

.hero-title {
  font-size: 52rpx;
  font-weight: bold;
  margin-bottom: 24rpx;
  display: block;
}

.hero-subtitle {
  font-size: 32rpx;
  opacity: 0.95;
  display: block;
}

.container {
  padding: 32rpx;
}

.section {
  margin-bottom: 80rpx;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 16rpx;
  font-size: 36rpx;
  font-weight: 600;
  color: #2c2c2c;
  margin-bottom: 32rpx;
}

.title-icon {
  font-size: 40rpx;
}

.advantage-list {
  display: flex;
  flex-direction: column;
  gap: 32rpx;
}

.advantage-item {
  display: flex;
  gap: 32rpx;
  background-color: white;
  border-radius: 24rpx;
  padding: 32rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
}

.advantage-icon {
  width: 96rpx;
  height: 96rpx;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48rpx;
  flex-shrink: 0;
}

.server-icon {
  background: linear-gradient(135deg, #667eea, #764ba2);
}

.advantage-content {
  flex: 1;
}

.advantage-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #2c2c2c;
  margin-bottom: 8rpx;
  display: block;
}

.advantage-desc {
  font-size: 28rpx;
  color: #999;
  line-height: 1.6;
  display: block;
}

.notice-list {
  display: flex;
  flex-direction: column;
  gap: 32rpx;
}

.notice-item {
  display: flex;
  gap: 32rpx;
  background-color: white;
  border-radius: 24rpx;
  padding: 32rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
  border-left: 8rpx solid #667eea;
}

.notice-number {
  width: 64rpx;
  height: 64rpx;
  border-radius: 50%;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32rpx;
  font-weight: bold;
  flex-shrink: 0;
}

.server-number {
  background-color: #667eea;
}

.notice-content {
  flex: 1;
}

.notice-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #2c2c2c;
  margin-bottom: 8rpx;
  display: block;
}

.notice-desc {
  font-size: 28rpx;
  color: #999;
  line-height: 1.6;
  display: block;
}

.action-buttons {
  margin: 80rpx 0;
}

.btn {
  border-radius: 48rpx;
  font-weight: 500;
  border: none;
}

.btn-primary {
  background: #3a3630;
  color: white;
  font-size: 32rpx;
  padding: 32rpx;
}

.server-btn {
  background: linear-gradient(135deg, #667eea, #764ba2);
  border: none;
}

.btn-outline {
  background: white;
  color: #3a3630;
  border: 2rpx solid #3a3630;
  font-size: 32rpx;
  padding: 32rpx;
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
</style>
