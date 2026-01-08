<template>
  <view class="settings-page">
    <view class="container">
      <!-- Account Security -->
      <view class="menu-section">
        <view class="menu-item" @click="showPasswordDialog">
          <view class="menu-icon i-carbon-locked"></view>
          <text class="menu-label">设置提现密码</text>
          <text class="menu-arrow">→</text>
        </view>
        <view class="menu-item" @click="handleNotificationSettings">
          <view class="menu-icon i-carbon-notification"></view>
          <text class="menu-label">消息通知</text>
          <text class="menu-arrow">→</text>
        </view>
      </view>

      <!-- Privacy & Account -->
      <view class="menu-section">
        <view class="menu-item" @click="handlePrivacy">
          <view class="menu-icon i-mdi-shield-check"></view>
          <text class="menu-label">隐私设置</text>
          <text class="menu-arrow">→</text>
        </view>
        <view class="menu-item" @click="handleAccount">
          <view class="menu-icon i-carbon-user"></view>
          <text class="menu-label">账号管理</text>
          <text class="menu-arrow">→</text>
        </view>
      </view>

      <!-- Agreement & Policy -->
      <view class="menu-section">
        <view class="menu-item" @click="handleAgreement">
          <view class="menu-icon i-carbon-document"></view>
          <text class="menu-label">用户协议</text>
          <text class="menu-arrow">→</text>
        </view>
        <view class="menu-item" @click="handlePrivacyPolicy">
          <view class="menu-icon i-carbon-catalog"></view>
          <text class="menu-label">隐私政策</text>
          <text class="menu-arrow">→</text>
        </view>
      </view>

      <!-- Cache & Version -->
      <view class="menu-section">
        <view class="menu-item" @click="handleClearCache">
          <view class="menu-icon i-carbon-trash-can"></view>
          <text class="menu-label">清除缓存</text>
          <text class="menu-value">{{ cacheSize }}</text>
        </view>
        <view class="menu-item">
          <view class="menu-icon i-carbon-information"></view>
          <text class="menu-label">当前版本</text>
          <text class="menu-value">v1.0.0</text>
        </view>
      </view>
    </view>

    <!-- 设置提现密码弹窗 -->
    <view v-if="passwordDialogVisible" class="password-dialog-mask" @click="closePasswordDialog">
      <view class="password-dialog" @click.stop>
        <view class="dialog-header">
          <text class="dialog-title">设置提现密码</text>
          <text class="dialog-close" @click="closePasswordDialog">×</text>
        </view>
        <view class="dialog-content">
          <view class="form-item">
            <text class="form-label">新密码</text>
            <input
              v-model="newPassword"
              :password="true"
              placeholder="请输入6-20位密码"
              class="form-input"
              maxlength="20"
              :focus="passwordInputFocus"
            />
          </view>
          <view class="form-item">
            <text class="form-label">确认密码</text>
            <input
              v-model="confirmPassword"
              :password="true"
              placeholder="请再次输入密码"
              class="form-input"
              maxlength="20"
            />
          </view>
          <view class="password-tips">
            <text class="tip-text">密码长度6-20位，建议使用字母、数字组合</text>
          </view>
        </view>
        <view class="dialog-footer">
          <button class="dialog-btn dialog-btn-cancel" @click="closePasswordDialog">取消</button>
          <button
            class="dialog-btn dialog-btn-confirm"
            :disabled="!canSubmitPassword || submitting"
            @click="handleSetPassword"
          >
            {{ submitting ? '设置中...' : '确认' }}
          </button>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, nextTick } from 'vue'
import { setPayPassword } from '@/api/user'
import md5 from 'blueimp-md5'

const cacheSize = ref('12.5MB')

// 密码弹窗相关
const passwordDialogVisible = ref(false)
const newPassword = ref('')
const confirmPassword = ref('')
const passwordInputFocus = ref(false)
const submitting = ref(false)

// 是否可提交密码
const canSubmitPassword = computed(() => {
  return newPassword.value.length >= 6 && confirmPassword.value.length >= 6
})

/** 显示设置密码弹窗 */
const showPasswordDialog = () => {
  newPassword.value = ''
  confirmPassword.value = ''
  passwordDialogVisible.value = true
  nextTick(() => {
    passwordInputFocus.value = true
  })
}

/** 关闭密码弹窗 */
const closePasswordDialog = () => {
  passwordDialogVisible.value = false
  passwordInputFocus.value = false
  // 安全：关闭时清空密码
  newPassword.value = ''
  confirmPassword.value = ''
}

/** 设置提现密码 */
const handleSetPassword = async () => {
  // 验证密码长度
  if (newPassword.value.length < 6) {
    uni.showToast({
      title: '密码长度不能少于6位',
      icon: 'none'
    })
    return
  }

  // 验证两次密码是否一致
  if (newPassword.value !== confirmPassword.value) {
    uni.showToast({
      title: '两次输入的密码不一致',
      icon: 'none'
    })
    return
  }

  if (submitting.value) return

  submitting.value = true
  try {
    // 对密码进行 MD5 加密
    const encryptedPassword = md5(newPassword.value)

    await setPayPassword({
      password: encryptedPassword
    })

    // 安全：成功后清空密码
    newPassword.value = ''
    confirmPassword.value = ''
    passwordDialogVisible.value = false

    uni.showToast({
      title: '提现密码设置成功',
      icon: 'success'
    })
  } catch (error) {
    console.error('设置提现密码失败:', error)
    // 安全：失败时也清空密码
    newPassword.value = ''
    confirmPassword.value = ''
  } finally {
    submitting.value = false
  }
}

const handleNotificationSettings = () => {
  uni.navigateTo({
    url: '/subPackages/message/message-settings'
  })
}

const handlePrivacy = () => {
  uni.showToast({
    title: '隐私设置功能开发中',
    icon: 'none'
  })
}

const handleAccount = () => {
  uni.showModal({
    title: '账号管理',
    content: '手机号绑定\n微信绑定\n注销账号',
    showCancel: false
  })
}

const handleAgreement = () => {
  uni.showModal({
    title: '用户协议',
    content: '这里显示用户协议内容...',
    showCancel: false
  })
}

const handlePrivacyPolicy = () => {
  uni.showModal({
    title: '隐私政策',
    content: '这里显示隐私政策内容...',
    showCancel: false
  })
}

const handleClearCache = () => {
  uni.showModal({
    title: '确认清除缓存吗?',
    success: (res) => {
      if (res.confirm) {
        cacheSize.value = '0MB'
        uni.showToast({
          title: '缓存已清除',
          icon: 'success'
        })
        setTimeout(() => {
          cacheSize.value = '12.5MB'
        }, 2000)
      }
    }
  })
}
</script>

<style scoped lang="scss">
.settings-page {
  min-height: 100vh;
  background: #f9f7f5;
}

.container {
  padding: 32rpx;
}

.menu-section {
  background-color: white;
  border-radius: 24rpx;
  overflow: hidden;
  margin-bottom: 32rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 32rpx;
  border-bottom: 1rpx solid #f0eeeb;
  transition: all 0.3s;

  &:last-child {
    border-bottom: none;
  }

  &:active {
    background-color: #f9f7f5;
  }
}

.menu-icon {
  width: 40rpx;
  height: 40rpx;
  margin-right: 24rpx;
  background-color: #3a3630;
}

.menu-label {
  flex: 1;
  font-size: 28rpx;
  color: #2c2c2c;
}

.menu-value {
  font-size: 28rpx;
  color: #999;
  margin-right: 16rpx;
}

.menu-arrow {
  color: #bbb;
  font-size: 28rpx;
}

/* 密码弹窗样式 */
.password-dialog-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
}

.password-dialog {
  width: 600rpx;
  background-color: white;
  border-radius: 24rpx;
  overflow: hidden;
}

.dialog-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 32rpx;
  border-bottom: 2rpx solid #f0eeeb;
}

.dialog-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #2c2c2c;
}

.dialog-close {
  font-size: 48rpx;
  color: #999;
  line-height: 1;
}

.dialog-content {
  padding: 32rpx;
}

.form-item {
  margin-bottom: 24rpx;
}

.form-label {
  display: block;
  font-size: 26rpx;
  color: #666;
  margin-bottom: 12rpx;
}

.password-tips {
  margin-top: 16rpx;
}

.tip-text {
  font-size: 24rpx;
  color: #999;
}

.dialog-footer {
  display: flex;
  border-top: 2rpx solid #f0eeeb;
}

.dialog-btn {
  flex: 1;
  padding: 28rpx;
  font-size: 28rpx;
  font-weight: 500;
  border: none;
  border-radius: 0;
  background-color: white;

  &::after {
    border: none;
  }
}

.dialog-btn-cancel {
  color: #999;
  border-right: 2rpx solid #f0eeeb;
}

.dialog-btn-confirm {
  color: #3a3630;
  font-weight: 600;

  &[disabled] {
    color: #ccc;
  }
}
</style>
