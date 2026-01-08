<template>
  <view class="message-detail-page page">
    <view v-if="message" class="container">
      <!-- 消息分类 -->
      <view class="message-category">
        <text class="category-icon">{{ categoryIcon }}</text>
        <text class="category-label">{{ categoryLabel }}</text>
      </view>

      <!-- 消息头部 -->
      <view class="message-header">
        <text class="message-title">{{ message.title }}</text>
        <text class="message-time">{{ message.time }}</text>
      </view>

      <!-- 消息正文 -->
      <view class="message-body">
        <text class="message-content">{{ message.content }}</text>
      </view>

      <!-- 操作按钮 -->
      <view v-if="message.actionUrl" class="message-actions">
        <button class="btn btn-primary btn-large btn-block" @click="handleAction">
          {{ message.actionText || '查看详情' }}
        </button>
      </view>
    </view>

    <!-- 消息不存在 -->
    <view v-else class="container">
      <view class="empty">
        <text class="empty-icon">📭</text>
        <text class="empty-text">消息不存在</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { useMessageStore } from '@/stores/message'

const messageStore = useMessageStore()

let messageId = ''

onLoad((options) => {
  if (options?.id) {
    messageId = options.id
  }
})

const message = computed(() => messageStore.getMessageById(messageId))

const categoryIcon = computed(() => {
  if (!message.value) return ''
  const cat = messageStore.categories.find((c) => c.key === message.value.category)
  return cat ? cat.icon : '📬'
})

const categoryLabel = computed(() => {
  if (!message.value) return ''
  const cat = messageStore.categories.find((c) => c.key === message.value.category)
  return cat ? cat.label + '通知' : '消息通知'
})

const handleAction = () => {
  if (message.value?.actionUrl) {
    uni.navigateTo({
      url: message.value.actionUrl
    })
  }
}

onMounted(() => {
  if (message.value) {
    messageStore.markAsRead(messageId)
  }
})
</script>

<style scoped lang="scss">
.message-detail-page {
  min-height: 100vh;
  background-color: #f9f7f5;
}

.container {
  padding: 32rpx;
}

.message-category {
  display: inline-flex;
  align-items: center;
  gap: 8rpx;
  padding: 8rpx 24rpx;
  background-color: rgba(58, 54, 48, 0.1);
  border-radius: 48rpx;
  margin-bottom: 32rpx;
}

.category-icon {
  font-size: 32rpx;
}

.category-label {
  font-size: 24rpx;
  color: #3a3630;
  font-weight: 500;
}

.message-header {
  margin-bottom: 48rpx;
}

.message-title {
  font-size: 40rpx;
  font-weight: bold;
  color: #2c2c2c;
  margin-bottom: 24rpx;
  line-height: 1.6;
  display: block;
}

.message-time {
  font-size: 24rpx;
  color: #bbb;
  display: block;
}

.message-body {
  background-color: white;
  border-radius: 24rpx;
  padding: 48rpx;
  margin-bottom: 48rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
}

.message-content {
  font-size: 28rpx;
  color: #2c2c2c;
  line-height: 1.6;
  white-space: pre-wrap;
  display: block;
}

.message-actions {
  display: flex;
  flex-direction: column;
  gap: 24rpx;
  margin-top: 48rpx;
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

.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 160rpx 0;
}

.empty-icon {
  font-size: 128rpx;
  margin-bottom: 32rpx;
  opacity: 0.5;
}

.empty-text {
  font-size: 28rpx;
  color: #999;
}
</style>
