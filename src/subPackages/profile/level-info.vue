<template>
  <view class="level-info-page page">
    <!-- Level Display -->
    <view class="level-display">
      <view class="level-badge-large" :style="{ backgroundColor: levelColor }">
        <text class="level-badge-text">{{ userStore.level || 'V1' }}</text>
      </view>
      <text class="level-name">{{ userStore.userInfo?.chef?.chefLevelName || '初级厨师' }}</text>
      <view class="level-score-display">
        <text class="score-number">{{ userStore.levelScore || 0 }}</text>
        <text class="score-label">当前分值</text>
      </view>
    </view>

    <!-- Level Progress -->
    <view class="card">
      <text class="card-title">等级进度</text>
      <view class="level-progress">
        <view class="progress-levels">
          <view class="progress-line"></view>
          <view
            v-for="level in levels"
            :key="level.name"
            class="progress-level"
            :class="{ active: isLevelActive(level.min) }"
          >
            <view class="progress-dot"></view>
            <text class="progress-label">{{ level.name }}</text>
            <text class="progress-score">{{ level.min }}分</text>
          </view>
        </view>
      </view>
    </view>

    <!-- Score Breakdown -->
    <view class="card">
      <text class="card-title">分值构成</text>
      <view class="score-breakdown">
        <view class="score-item">
          <view class="score-item-header">
            <text class="score-item-label">资料完善度</text>
            <text class="score-item-value">{{ profileScore }}/10分</text>
          </view>
          <view class="score-bar">
            <view class="score-bar-fill" :style="{ width: (profileScore / 10 * 100) + '%' }"></view>
          </view>
        </view>

        <view class="score-item">
          <view class="score-item-header">
            <text class="score-item-label">{{ isChef ? '试菜评分' : '资料评分' }}</text>
            <text class="score-item-value">{{ skillScore }}/40分</text>
          </view>
          <view class="score-bar">
            <view class="score-bar-fill" :style="{ width: (skillScore / 40 * 100) + '%' }"></view>
          </view>
        </view>

        <view class="score-item">
          <view class="score-item-header">
            <text class="score-item-label">接单完成率</text>
            <text class="score-item-value">{{ completionScore }}/20分</text>
          </view>
          <view class="score-bar">
            <view class="score-bar-fill" :style="{ width: (completionScore / 20 * 100) + '%' }"></view>
          </view>
        </view>

        <view class="score-item">
          <view class="score-item-header">
            <text class="score-item-label">客户评价</text>
            <text class="score-item-value">{{ ratingScore }}/20分</text>
          </view>
          <view class="score-bar">
            <view class="score-bar-fill" :style="{ width: (ratingScore / 20 * 100) + '%' }"></view>
          </view>
        </view>

        <view class="score-item">
          <view class="score-item-header">
            <text class="score-item-label">邀请成功数</text>
            <text class="score-item-value">{{ inviteScore }}/10分</text>
          </view>
          <view class="score-bar">
            <view class="score-bar-fill" :style="{ width: (inviteScore / 10 * 100) + '%' }"></view>
          </view>
        </view>
      </view>
    </view>

    <!-- Level Benefits -->
    <view class="card">
      <text class="card-title">等级权益</text>
      <view class="benefits-list">
        <view class="benefit-item">
          <text class="benefit-icon">📍</text>
          <text class="benefit-text">接单区域: {{ orderRange }}</text>
        </view>
        <view class="benefit-item">
          <text class="benefit-icon">📋</text>
          <text class="benefit-text">每月接单上限: {{ orderLimit }}</text>
        </view>
        <view class="benefit-item">
          <text class="benefit-icon">⭐</text>
          <text class="benefit-text">优先接单: {{ priority }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useUserStore } from '@/stores/user'
import { getLevelColor } from '@/utils/format-helpers'

const userStore = useUserStore()

const levelColor = computed(() => getLevelColor(userStore.level))

const levels = [
  { name: 'V1', min: 0 },
  { name: 'V2', min: 60 },
  { name: 'V3', min: 71 },
  { name: 'V4', min: 81 },
  { name: 'V5', min: 91 }
]

const isLevelActive = (minScore: number) => {
  return userStore.levelScore >= minScore
}

// 分值计算
const chef = computed(() => userStore.userInfo?.chef || {})
const stats = computed(() => userStore.userInfo?.stats || {})

const profileScore = computed(() => chef.value.comprehensiveScore || 10)
const skillScore = computed(() => chef.value.score || 36)
const completionScore = computed(() => Math.round((stats.value.completionRate || 95) / 100 * 20))
const ratingScore = computed(() => Math.round((stats.value.rating || 4.8) / 5 * 20))
const inviteScore = computed(() => Math.min((stats.value.inviteCount || 5) * 2, 10))

// 等级权益
const orderRange = computed(() => {
  const ranges: Record<string, string> = {
    V1: '同城3公里',
    V2: '同城5公里',
    V3: '同城10公里',
    V4: '同城20公里',
    V5: '同城全域'
  }
  return ranges[userStore.level || 'V1'] || '同城3公里'
})

const orderLimit = computed(() => {
  const limits: Record<string, string> = {
    V1: '5单',
    V2: '10单',
    V3: '20单',
    V4: '50单',
    V5: '不限'
  }
  return limits[userStore.level || 'V1'] || '5单'
})

const priority = computed(() => {
  const priorities: Record<string, string> = {
    V1: '普通',
    V2: '普通',
    V3: '优先',
    V4: '优先',
    V5: '最高优先'
  }
  return priorities[userStore.level || 'V1'] || '普通'
})
</script>

<style scoped lang="scss">
.level-info-page {
  min-height: 100vh;
  background: #f9f7f5;
  padding: 32rpx;
}

.level-display {
  text-align: center;
  padding: 64rpx 0;
  background: linear-gradient(135deg, #3a3630, #5a5248);
  border-radius: 24rpx;
  margin-bottom: 32rpx;
  color: white;
}

.level-badge-large {
  width: 160rpx;
  height: 160rpx;
  border-radius: 24rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 32rpx;
  box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.3);
}

.level-badge-text {
  font-size: 64rpx;
  font-weight: bold;
  color: white;
}

.level-name {
  font-size: 40rpx;
  font-weight: 600;
  margin-bottom: 32rpx;
  display: block;
}

.level-score-display {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  background-color: rgba(255, 255, 255, 0.2);
  border-radius: 16rpx;
  padding: 24rpx 64rpx;
}

.score-number {
  font-size: 64rpx;
  font-weight: bold;
  margin-bottom: 8rpx;
}

.score-label {
  font-size: 24rpx;
  opacity: 0.9;
}

.card {
  background: white;
  border-radius: 24rpx;
  padding: 32rpx;
  margin-bottom: 32rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
}

.card-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #2c2c2c;
  margin-bottom: 32rpx;
  display: block;
}

.level-progress {
  padding: 32rpx 0;
}

.progress-levels {
  display: flex;
  justify-content: space-between;
  position: relative;
}

.progress-line {
  position: absolute;
  top: 24rpx;
  left: 0;
  right: 0;
  height: 4rpx;
  background-color: #f0eeeb;
  z-index: 0;
}

.progress-level {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  z-index: 1;
}

.progress-dot {
  width: 48rpx;
  height: 48rpx;
  border-radius: 50%;
  background-color: #f5f5f5;
  border: 6rpx solid #e0e0e0;
  margin-bottom: 16rpx;
  transition: all 0.3s;
}

.progress-level.active .progress-dot {
  background-color: #3a3630;
  border-color: #3a3630;
  box-shadow: 0 0 0 8rpx rgba(58, 54, 48, 0.1);
}

.progress-label {
  font-size: 24rpx;
  font-weight: 600;
  color: #999;
  margin-bottom: 8rpx;
}

.progress-level.active .progress-label {
  color: #3a3630;
}

.progress-score {
  font-size: 20rpx;
  color: #bbb;
}

.score-breakdown {
  display: flex;
  flex-direction: column;
  gap: 32rpx;
}

.score-item-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16rpx;
}

.score-item-label {
  font-size: 28rpx;
  color: #2c2c2c;
}

.score-item-value {
  font-size: 28rpx;
  font-weight: 600;
  color: #3a3630;
}

.score-bar {
  height: 16rpx;
  background-color: #f5f5f5;
  border-radius: 8rpx;
  overflow: hidden;
}

.score-bar-fill {
  height: 100%;
  background: linear-gradient(90deg, #3a3630, #5a5248);
  border-radius: 8rpx;
  transition: width 0.3s;
}

.benefits-list {
  display: flex;
  flex-direction: column;
  gap: 32rpx;
}

.benefit-item {
  display: flex;
  align-items: center;
  gap: 24rpx;
  padding: 24rpx;
  background-color: #f9f7f5;
  border-radius: 16rpx;
}

.benefit-icon {
  font-size: 48rpx;
}

.benefit-text {
  font-size: 28rpx;
  color: #2c2c2c;
}
</style>
