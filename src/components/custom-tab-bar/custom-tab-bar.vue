<template>
  <view class="custom-tab-bar">
    <view
      v-for="(item, index) in tabbarStore.tabs"
      :key="index"
      class="tab-item"
      :class="{ active: tabbarStore.selectedIndex === index }"
      @click="switchTab(item, index)"
    >
      <view class="tab-icon" :class="item.icon"></view>
      <text class="tab-text">{{ item.label }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { useTabbarStore } from '@/stores/tabbar'

const tabbarStore = useTabbarStore()

const switchTab = (item: { path: string }, index: number) => {
  if (tabbarStore.selectedIndex === index) return

  // 先更新状态
  tabbarStore.setSelectedIndex(index)

  // 然后切换页面
  uni.switchTab({
    url: item.path
  })
}
</script>

<style scoped lang="scss">
.custom-tab-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: #2b2a27;
  display: flex;
  align-items: center;
  justify-content: space-around;
  box-shadow: 0 -2rpx 20rpx rgba(0, 0, 0, 0.3);
  z-index: 999;
  padding: 8rpx 0 calc(8rpx + env(safe-area-inset-bottom));
}

.tab-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex: 1;
  padding: 8rpx 0;
  transition: all 0.3s ease;
  position: relative;

  &:active {
    opacity: 0.7;
  }
}

.tab-icon {
  width: 44rpx;
  height: 44rpx;
  margin-bottom: 4rpx;
  background-color: rgba(255, 255, 255, 0.5);
  transition: all 0.3s ease;
}

.tab-text {
  font-size: 20rpx;
  color: rgba(255, 255, 255, 0.5);
  transition: all 0.3s ease;
  font-weight: 400;
  line-height: 1.2;
}

.tab-item.active {
  .tab-icon {
    background-color: #d4a574;
    filter: drop-shadow(0 0 8rpx rgba(212, 165, 116, 0.6));
    transform: scale(1.1);
  }

  .tab-text {
    color: #d4a574;
    font-weight: 600;
  }
}

// 中间项特殊样式(掌灯私宴)
.tab-item:nth-child(2) {
  &.active {
    .tab-icon {
      background: linear-gradient(135deg, #f7b500 0%, #d4a574 50%, #f7931e 100%);
      filter: drop-shadow(0 2rpx 12rpx rgba(247, 181, 0, 0.5));
      transform: scale(1.15);
    }

    .tab-text {
      background: linear-gradient(90deg, #f7b500 0%, #d4a574 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      font-weight: 700;
    }
  }
}
</style>
