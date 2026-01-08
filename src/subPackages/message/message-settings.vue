<template>
  <view class="message-settings-page">
    <view class="container">
      <!-- 订阅消息设置 -->
      <view class="section">
        <text class="section-title">订阅消息设置</text>
        <view class="settings-card">
          <view class="setting-item">
            <view class="setting-info">
              <text class="setting-label">审核通知</text>
              <text class="setting-desc">实名认证、入驻资料审核结果</text>
            </view>
            <switch
              :checked="settings.audit"
              @change="handleSwitchChange($event, 'audit')"
              color="#3a3630"
            />
          </view>

          <view class="setting-item">
            <view class="setting-info">
              <text class="setting-label">试菜通知</text>
              <text class="setting-desc">试菜申请、安排、评价通知</text>
            </view>
            <switch
              :checked="settings.trial"
              @change="handleSwitchChange($event, 'trial')"
              color="#3a3630"
            />
          </view>

          <view class="setting-item">
            <view class="setting-info">
              <text class="setting-label">订单通知</text>
              <text class="setting-desc">新订单、订单取消、结算通知</text>
            </view>
            <switch
              :checked="settings.order"
              @change="handleSwitchChange($event, 'order')"
              color="#3a3630"
            />
          </view>

          <view class="setting-item">
            <view class="setting-info">
              <text class="setting-label">奖励通知</text>
              <text class="setting-desc">邀请奖励、提现到账通知</text>
            </view>
            <switch
              :checked="settings.reward"
              @change="handleSwitchChange($event, 'reward')"
              color="#3a3630"
            />
          </view>

          <view class="setting-item">
            <view class="setting-info">
              <text class="setting-label">系统通知</text>
              <text class="setting-desc">等级更新、规则调整通知</text>
            </view>
            <switch
              :checked="settings.system"
              @change="handleSwitchChange($event, 'system')"
              color="#3a3630"
            />
          </view>
        </view>
      </view>

      <!-- 提醒方式 -->
      <view class="section">
        <text class="section-title">提醒方式</text>
        <view class="settings-card">
          <view class="setting-item">
            <view class="setting-info">
              <text class="setting-label">小程序内红点提醒</text>
            </view>
            <switch
              :checked="settings.badge"
              @change="handleSwitchChange($event, 'badge')"
              color="#3a3630"
            />
          </view>

          <view class="setting-item">
            <view class="setting-info">
              <text class="setting-label">消息推送声音</text>
            </view>
            <switch
              :checked="settings.sound"
              @change="handleSwitchChange($event, 'sound')"
              color="#3a3630"
            />
          </view>
        </view>
      </view>

      <!-- 消息管理 -->
      <view class="section">
        <text class="section-title">消息管理</text>
        <view class="settings-card">
          <view class="setting-item">
            <view class="setting-info">
              <text class="setting-label">30天自动清理已读消息</text>
              <text class="setting-desc">开启后已读消息将在30天后自动删除</text>
            </view>
            <switch
              :checked="settings.autoClear"
              @change="handleSwitchChange($event, 'autoClear')"
              color="#3a3630"
            />
          </view>
        </view>
      </view>

      <!-- 保存按钮 -->
      <button class="btn btn-primary btn-block" @click="handleSave">保存设置</button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

interface MessageSettings {
  audit: boolean
  trial: boolean
  order: boolean
  reward: boolean
  system: boolean
  badge: boolean
  sound: boolean
  autoClear: boolean
}

const settings = ref<MessageSettings>({
  audit: true,
  trial: true,
  order: true,
  reward: true,
  system: true,
  badge: true,
  sound: true,
  autoClear: false
})

const handleSwitchChange = (e: any, key: keyof MessageSettings) => {
  settings.value[key] = e.detail.value
}

const handleSave = () => {
  // 保存设置到本地存储
  uni.setStorageSync('messageSettings', JSON.stringify(settings.value))
  uni.showToast({
    title: '设置已保存',
    icon: 'success',
    duration: 2000
  })
  setTimeout(() => {
    uni.navigateBack()
  }, 2000)
}

// 加载设置
const loadSettings = () => {
  const saved = uni.getStorageSync('messageSettings')
  if (saved) {
    try {
      settings.value = JSON.parse(saved)
    } catch (e) {
      console.error('Failed to parse message settings:', e)
    }
  }
}

onMounted(() => {
  loadSettings()
})
</script>

<style scoped lang="scss">
.message-settings-page {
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

.container {
  padding: 32rpx;
}

.section {
  margin-bottom: 48rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #2c2c2c;
  margin-bottom: 24rpx;
  display: block;
}

.settings-card {
  background-color: white;
  border-radius: 24rpx;
  overflow: hidden;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
}

.setting-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 32rpx;
  border-bottom: 2rpx solid #f0eeeb;
}

.setting-item:last-child {
  border-bottom: none;
}

.setting-info {
  flex: 1;
  margin-right: 24rpx;
}

.setting-label {
  font-size: 28rpx;
  color: #2c2c2c;
  font-weight: 500;
  margin-bottom: 8rpx;
  display: block;
}

.setting-desc {
  font-size: 24rpx;
  color: #999;
  line-height: 1.6;
  display: block;
}

.btn {
  padding: 28rpx;
  border-radius: 48rpx;
  font-size: 28rpx;
  font-weight: 500;
  border: none;

  &.btn-primary {
    background: #3a3630;
    color: white;
  }

  &.btn-large {
    padding: 32rpx;
    font-size: 32rpx;
  }

  &.btn-block {
    width: 100%;
  }
}
</style>
