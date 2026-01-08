<template>
  <view v-if="visible" class="wechat-auth-modal">
    <view class="modal-mask" @click="handleCancel"></view>
    <view class="modal-content">
      <view class="modal-header">
        <text class="header-icon">🔐</text>
        <text class="header-title">申请获取以下权限</text>
        <text class="header-subtitle">获得你的公开信息（昵称、头像等）</text>
      </view>

      <view class="modal-body">
        <view class="permission-list">
          <view class="permission-item">
            <text class="permission-icon">✓</text>
            <text class="permission-text">获取你的昵称、头像</text>
          </view>
          <view class="permission-item">
            <text class="permission-icon">✓</text>
            <text class="permission-text">用于完善个人资料</text>
          </view>
        </view>

        <view class="notice">
          <text class="notice-text">授权后可在个人中心修改资料</text>
        </view>
      </view>

      <view class="modal-footer">
        <button class="btn btn-cancel" @click="handleCancel">暂不授权</button>
        <button
          class="btn btn-confirm"
          open-type="getUserProfile"
          @getuserprofile="handleGetUserProfile"
        >
          允许授权
        </button>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
interface Props {
  visible?: boolean
}

interface UserProfile {
  userInfo: {
    nickName: string
    avatarUrl: string
    gender: number
    country: string
    province: string
    city: string
  }
  rawData: string
  signature: string
  encryptedData: string
  iv: string
}

const props = withDefaults(defineProps<Props>(), {
  visible: false
})

const emit = defineEmits<{
  'update:visible': [value: boolean]
  success: [userInfo: UserProfile['userInfo']]
  cancel: []
}>()

const handleCancel = () => {
  emit('update:visible', false)
  emit('cancel')
}

const handleGetUserProfile = (e: any) => {
  if (e.detail.errMsg === 'getUserProfile:ok') {
    const userInfo = e.detail.userInfo
    emit('update:visible', false)
    emit('success', userInfo)
    uni.showToast({
      title: '授权成功',
      icon: 'success'
    })
  } else {
    uni.showToast({
      title: '授权失败',
      icon: 'none'
    })
  }
}
</script>

<style scoped lang="scss">
.wechat-auth-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-mask {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.6);
}

.modal-content {
  position: relative;
  width: 600rpx;
  background-color: white;
  border-radius: 32rpx;
  overflow: hidden;
  animation: slideUp 0.3s ease-out;
}

@keyframes slideUp {
  from {
    transform: translateY(100rpx);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.modal-header {
  padding: 64rpx 32rpx 32rpx;
  text-align: center;
  background: linear-gradient(135deg, #8b7d6b 0%, #a89583 100%);
  color: white;
}

.header-icon {
  font-size: 96rpx;
  margin-bottom: 24rpx;
  display: block;
}

.header-title {
  font-size: 36rpx;
  font-weight: 600;
  margin-bottom: 16rpx;
  display: block;
}

.header-subtitle {
  font-size: 24rpx;
  opacity: 0.9;
  display: block;
}

.modal-body {
  padding: 48rpx 32rpx;
}

.permission-list {
  margin-bottom: 32rpx;
}

.permission-item {
  display: flex;
  align-items: center;
  gap: 16rpx;
  padding: 16rpx 0;
}

.permission-icon {
  width: 40rpx;
  height: 40rpx;
  background-color: #738b70;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24rpx;
  flex-shrink: 0;
}

.permission-text {
  font-size: 28rpx;
  color: #2c2c2c;
}

.notice {
  padding: 24rpx;
  background-color: #fff3e6;
  border-radius: 16rpx;
  border-left: 6rpx solid #d4b98c;
}

.notice-text {
  font-size: 24rpx;
  color: #8b7d6b;
  line-height: 1.6;
}

.modal-footer {
  display: flex;
  gap: 24rpx;
  padding: 0 32rpx 48rpx;
}

.btn {
  flex: 1;
  height: 88rpx;
  border-radius: 44rpx;
  font-size: 28rpx;
  font-weight: 500;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-cancel {
  background-color: #f0eeeb;
  color: #666;
}

.btn-cancel::after {
  border: none;
}

.btn-confirm {
  background: linear-gradient(135deg, #8b7d6b 0%, #a89583 100%);
  color: white;
}

.btn-confirm::after {
  border: none;
}
</style>
