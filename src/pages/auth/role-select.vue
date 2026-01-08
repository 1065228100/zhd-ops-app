<template>
  <view class="role-select-page page">
    <view class="container">
      <view class="role-intro">
        <text class="intro-title">请选择您的职业类型</text>
        <text class="intro-desc">选择后将进入对应的入驻流程</text>
      </view>

      <view class="role-cards">
        <view
          class="role-card"
          :class="{ selected: selectedRole === 'chef' }"
          @click="selectRole('chef')"
        >
          <view class="role-icon">👨‍🍳</view>
          <view class="role-name">厨师</view>
          <view class="role-desc">提供上门烹饪服务</view>
          <view v-if="selectedRole === 'chef'" class="selected-badge">
            <text class="badge-text">✓</text>
          </view>
        </view>

        <view
          class="role-card"
          :class="{ selected: selectedRole === 'server' }"
          @click="selectRole('server')"
        >
          <view class="role-icon">🧑‍💼</view>
          <view class="role-name">服务员</view>
          <view class="role-desc">提供上门服务支持</view>
          <view v-if="selectedRole === 'server'" class="selected-badge">
            <text class="badge-text">✓</text>
          </view>
        </view>
      </view>

      <button
        class="btn-primary w-full mt-lg"
        :class="{ disabled: !selectedRole }"
        :disabled="!selectedRole"
        @click="handleNext"
      >
        下一步
      </button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useUserStore } from '@/stores/user'
import type { UserRole } from '@/types/user'

const userStore = useUserStore()

const selectedRole = ref<UserRole | ''>('')

// 页面加载时回显已选择的身份类型
onMounted(() => {
  if (userStore.userInfo?.chefType) {
    // 将 chefType 映射为 role
    selectedRole.value = userStore.userInfo.chefType === 'CHEF' ? 'chef' : 'server'
  }
})

// 选择角色
const selectRole = (role: UserRole) => {
  selectedRole.value = role
}

// 下一步
const handleNext = () => {
  if (!selectedRole.value) return

  // 将 role 映射为 chefType
  const chefType = selectedRole.value === 'chef' ? 'CHEF' : 'WAITER'

  // 保存角色和 chefType 到 Store
  if (userStore.userInfo) {
    userStore.userInfo.role = selectedRole.value
    userStore.userInfo.chefType = chefType as 'CHEF' | 'WAITER'
    uni.setStorageSync('userInfo', userStore.userInfo)
  } else {
    // 如果没有 userInfo，使用 updateUserInfo 创建
    userStore.updateUserInfo({
      role: selectedRole.value,
      chefType: chefType as 'CHEF' | 'WAITER'
    })
  }

  uni.showToast({
    title: '角色选择成功',
    icon: 'success'
  })

  // 跳转到实名认证
  setTimeout(() => {
    // 如果已经实名认证 跳转厨师/服务员 完善信息页面
    if (userStore.isRealNameVerified) {
      uni.navigateTo({
        url: '/pages/auth/profile-form'
      })
      return
    }
    uni.navigateTo({
      url: '/pages/auth/real-name'
    })
  }, 1000)
}
</script>

<style scoped lang="scss">
.role-select-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #3a3630 0%, #8b7d6b 100%);
  padding: 80rpx 32rpx;
}

.container {
  max-width: 750rpx;
  margin: 0 auto;
}

.role-intro {
  text-align: center;
  padding: 80rpx 0;

  .intro-title {
    display: block;
    font-size: 44rpx;
    font-weight: bold;
    color: white;
    margin-bottom: 24rpx;
  }

  .intro-desc {
    display: block;
    font-size: 28rpx;
    color: rgba(255, 255, 255, 0.9);
  }
}

.role-cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 32rpx;
  margin-bottom: 64rpx;
}

.role-card {
  position: relative;
  background-color: white;
  border-radius: 32rpx;
  padding: 64rpx 32rpx;
  text-align: center;
  transition: all 0.3s;
  border: 4rpx solid transparent;
  overflow: hidden;

  &.selected {
    border-color: #d4b98c;
    background-color: #f9f7f5;
    transform: translateY(-8rpx);
    box-shadow: 0 12rpx 32rpx rgba(212, 185, 140, 0.3);
  }

  .role-icon {
    font-size: 120rpx;
    line-height: 120rpx;
    margin-bottom: 32rpx;
  }

  .role-name {
    font-size: 36rpx;
    font-weight: 600;
    color: #2c2c2c;
    margin-bottom: 16rpx;
  }

  .role-desc {
    font-size: 24rpx;
    color: #777;
    line-height: 1.5;
  }

  .selected-badge {
    position: absolute;
    top: 16rpx;
    right: 16rpx;
    width: 48rpx;
    height: 48rpx;
    background: #d4b98c;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;

    .badge-text {
      color: white;
      font-size: 28rpx;
      font-weight: bold;
    }
  }
}

.btn-primary {
  background: white;
  color: #3a3630;
  border-radius: 24rpx;
  font-size: 32rpx;
  font-weight: 600;
  border: none;
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.15);

  &.disabled {
    background: rgba(255, 255, 255, 0.3);
    color: rgba(255, 255, 255, 0.5);
    box-shadow: none;
  }
}
</style>
