<template>
  <view class="message-center-page">
    <!-- 未读横幅 -->
    <view v-if="messageStore.unreadCount > 0" class="unread-banner">
      <text>未读 ({{ messageStore.unreadCount }})</text>
      <button class="btn-text" @click="handleMarkAllRead">全部已读</button>
    </view>

    <!-- 分类标签 -->
    <scroll-view class="category-tabs" scroll-x scroll-with-animation>
      <view class="tabs-scroll">
        <view
          v-for="category in messageStore.categories"
          :key="category.key"
          class="tab-item"
          :class="{ active: activeCategory === category.key }"
          @click="handleCategoryChange(category.key)"
        >
          <text class="tab-icon">{{ category.icon }}</text>
          <text class="tab-label">{{ category.label }}</text>
          <text v-if="getUnreadCount(category.key) > 0" class="tab-badge">
            {{ getUnreadCount(category.key) }}
          </text>
        </view>
      </view>
    </scroll-view>

    <!-- 消息列表 -->
    <view class="container">
      <!-- 加载状态 -->
      <view v-if="messageStore.loading && currentMessages.length === 0" class="loading">
        <text>加载中...</text>
      </view>

      <view v-else-if="currentMessages.length > 0" class="message-list">
        <view
          v-for="message in currentMessages"
          :key="message.id"
          class="message-item"
          :class="{ unread: !message.read }"
          @click="handleMessageClick(message)"
        >
          <view v-if="!message.read" class="message-dot"></view>
          <text class="message-icon">{{ getCategoryIcon(message.category) }}</text>
          <view class="message-content">
            <view class="message-header">
              <text class="message-title">{{ message.title }}</text>
              <text class="message-time">{{ formatTime(message.time) }}</text>
            </view>
            <text class="message-summary">{{ message.content }}</text>
          </view>
          <view class="message-actions">
            <view class="btn-icon i-carbon-trash-can" @click.stop="handleDelete(message.id)"></view>
          </view>
        </view>
      </view>

      <!-- 空状态 -->
      <view v-else class="empty">
        <view class="empty-icon i-carbon-mail-all"></view>
        <text class="empty-text">暂无消息</text>
      </view>

      <!-- 批量操作 -->
      <view v-if="currentMessages.length > 0" class="batch-actions">
        <button class="btn btn-outline" @click="handleBatchRead">一键已读</button>
        <button class="btn btn-outline" @click="handleBatchDelete">批量删除</button>
      </view>

      <!-- 加载更多状态 -->
      <view v-if="currentMessages.length > 0" class="load-more">
        <text v-if="loadingMore" class="load-more-text">加载中...</text>
        <text v-else-if="!hasMore" class="load-more-text">没有更多了</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { onReachBottom, onPullDownRefresh } from '@dcloudio/uni-app'
import { useMessageStore } from '@/stores/message'
import type { Message } from '@/stores/message'

const messageStore = useMessageStore()

const activeCategory = ref('all')
const loadingMore = ref(false)

const currentMessages = computed(() => {
  return messageStore.getMessagesByCategory(activeCategory.value)
})

const getUnreadCount = (category: string) => {
  return messageStore.getUnreadCountByCategory(category)
}

const getCategoryIcon = (category: string) => {
  const cat = messageStore.categories.find((c) => c.key === category)
  return cat ? cat.icon : '📬'
}

const formatTime = (time: string) => {
  const now = new Date()
  const msgTime = new Date(time)
  const diff = now.getTime() - msgTime.getTime()
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))

  if (days === 0) {
    const hours = Math.floor(diff / (1000 * 60 * 60))
    if (hours === 0) {
      const minutes = Math.floor(diff / (1000 * 60))
      return minutes === 0 ? '刚刚' : `${minutes}分钟前`
    }
    return `${hours}小时前`
  } else if (days === 1) {
    return '昨天'
  } else if (days < 7) {
    return `${days}天前`
  } else {
    return time.split(' ')[0]
  }
}

// 切换分类
const handleCategoryChange = async (categoryKey: string) => {
  activeCategory.value = categoryKey
  await messageStore.loadMessagesByCategory(categoryKey)
}

const handleMessageClick = async (message: Message) => {
  await messageStore.markAsRead(message.id)
  if (message.uri) {
    uni.navigateTo({
      url: message.uri
    })
  } else {
    uni.navigateTo({
      url: `/subPackages/message/message-detail?id=${message.id}`
    })
  }
}

const handleDelete = (id: number) => {
  uni.showModal({
    title: '确认删除',
    content: '确认删除这条消息吗?',
    success: async (res) => {
      if (res.confirm) {
        await messageStore.deleteMessage(id)
        uni.showToast({
          title: '已删除',
          icon: 'success'
        })
      }
    }
  })
}

// 全部已读（顶部按钮）
const handleMarkAllRead = async () => {
  await messageStore.markAllAsRead()
  uni.showToast({
    title: '已全部标记为已读',
    icon: 'success'
  })
}

// 一键已读（当前分类）
const handleBatchRead = async () => {
  const categoryKey = activeCategory.value === 'all' ? undefined : activeCategory.value
  await messageStore.markAllAsRead(categoryKey)
  uni.showToast({
    title: '已全部标记为已读',
    icon: 'success'
  })
}

const handleBatchDelete = () => {
  uni.showModal({
    title: '批量删除',
    content: `确认删除${currentMessages.value.length}条消息吗?`,
    success: async (res) => {
      if (res.confirm) {
        const ids = currentMessages.value.map((m) => m.id)
        await messageStore.deleteMessages(ids)
        uni.showToast({
          title: '已删除',
          icon: 'success'
        })
      }
    }
  })
}

// 是否还有更多数据
const hasMore = computed(() => {
  return messageStore.messages.length < messageStore.total
})

// 触底加载更多
onReachBottom(async () => {
  if (loadingMore.value || !hasMore.value) return
  loadingMore.value = true
  try {
    const categoryKey = activeCategory.value === 'all' ? undefined : activeCategory.value
    await messageStore.loadMore(categoryKey)
  } finally {
    loadingMore.value = false
  }
})

// 下拉刷新
onPullDownRefresh(async () => {
  await messageStore.refresh(activeCategory.value)
  uni.stopPullDownRefresh()
})

onMounted(async () => {
  await messageStore.loadMessages()
})
</script>

<style scoped lang="scss">
.message-center-page {
  min-height: 100vh;
  background-color: #f9f7f5;
}

.unread-banner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16rpx 32rpx;
  background-color: #fff3e6;
  color: #8b7d6b;
  font-size: 24rpx;
}

.btn-text {
  background: none;
  border: none;
  color: #3a3630;
  font-size: 24rpx;
  padding: 8rpx 16rpx;
}

.category-tabs {
  background-color: white;
  border-bottom: 2rpx solid #f0eeeb;
  white-space: nowrap;
}

.tabs-scroll {
  display: inline-flex;
  padding: 16rpx 32rpx;
  gap: 24rpx;
}

.tab-item {
  display: inline-flex;
  align-items: center;
  gap: 8rpx;
  padding: 16rpx 24rpx;
  border-radius: 48rpx;
  background-color: #f9f7f5;
  transition: all 0.3s;
  white-space: nowrap;
  position: relative;

  &.active {
    background-color: #3a3630;
    color: white;
  }
}

.tab-icon {
  font-size: 32rpx;
}

.tab-label {
  font-size: 24rpx;
  font-weight: 500;
}

.tab-badge {
  background-color: #fa5151;
  color: white;
  font-size: 20rpx;
  padding: 4rpx 12rpx;
  border-radius: 24rpx;
  min-width: 36rpx;
  text-align: center;
}

.tab-item.active .tab-badge {
  background-color: white;
  color: #fa5151;
}

.container {
  padding: 32rpx;
}

.loading {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 64rpx;
  color: #999;
}

.message-list {
  display: flex;
  flex-direction: column;
  margin-bottom: 32rpx;
}

.message-item {
  display: flex;
  align-items: flex-start;
  gap: 24rpx;
  padding: 32rpx;
  background-color: white;
  border-bottom: 2rpx solid #f0eeeb;
  transition: all 0.3s;
  position: relative;

  &.unread {
    background-color: #f0f9ff;
  }

  &:active {
    background-color: #f9f7f5;
  }

  &:first-child {
    border-top-left-radius: 24rpx;
    border-top-right-radius: 24rpx;
  }

  &:last-child {
    border-bottom-left-radius: 24rpx;
    border-bottom-right-radius: 24rpx;
    border-bottom: none;
  }
}

.message-dot {
  position: absolute;
  left: 16rpx;
  top: 50%;
  transform: translateY(-50%);
  width: 16rpx;
  height: 16rpx;
  background-color: #fa5151;
  border-radius: 50%;
}

.message-icon {
  font-size: 64rpx;
  flex-shrink: 0;
}

.message-content {
  flex: 1;
  min-width: 0;
}

.message-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8rpx;
}

.message-title {
  font-size: 28rpx;
  font-weight: 600;
  color: #2c2c2c;
  flex: 1;
}

.message-time {
  font-size: 20rpx;
  color: #bbb;
  white-space: nowrap;
  margin-left: 16rpx;
}

.message-summary {
  font-size: 24rpx;
  color: #999;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  display: block;
}

.message-actions {
  display: flex;
  gap: 8rpx;
}

.btn-icon {
  width: 36rpx;
  height: 36rpx;
  background-color: #999;
  padding: 8rpx;
  opacity: 0.6;
  transition: opacity 0.3s;
}

.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 160rpx 0;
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

.batch-actions {
  display: flex;
  gap: 24rpx;
  margin: 48rpx 0;
}

.batch-actions .btn {
  flex: 1;
  padding: 24rpx;
  border-radius: 48rpx;
  font-size: 26rpx;
  font-weight: 500;
  border: none;

  &.btn-outline {
    background: white;
    color: #3a3630;
    border: 2rpx solid #3a3630;
  }
}

.load-more {
  display: flex;
  justify-content: center;
  padding: 32rpx 0;
}

.load-more-text {
  font-size: 24rpx;
  color: #999;
}

.tips {
  display: flex;
  align-items: center;
  gap: 16rpx;
  padding: 24rpx;
  background-color: #f9f7f5;
  border-radius: 16rpx;
  margin-bottom: 48rpx;
}

.tips-icon {
  width: 32rpx;
  height: 32rpx;
  background-color: #d4b98c;
}

.tips-text {
  font-size: 24rpx;
  color: #bbb;
}
</style>
