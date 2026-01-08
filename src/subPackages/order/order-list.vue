<template>
  <view class="order-list-page">
    <!-- Tabs -->
    <view class="tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        class="tab-item"
        :class="{ active: activeTab === tab.key }"
        @click="activeTab = tab.key"
      >
        <text class="tab-label">{{ tab.label }}</text>
        <text v-if="tab.count > 0" class="tab-badge">{{ tab.count }}</text>
      </view>
    </view>

    <!-- Sub Tabs (已完成订单) -->
    <view v-if="activeTab === 'completed'" class="sub-tabs">
      <view
        v-for="subTab in subTabs"
        :key="subTab.key"
        class="sub-tab-item"
        :class="{ active: activeSubTab === subTab.key }"
        @click="activeSubTab = subTab.key"
      >
        {{ subTab.label }}
      </view>
    </view>

    <!-- 订单列表 -->
    <view class="container">
      <view v-if="currentOrders.length > 0" class="orders-list">
        <OrderCard
          v-for="order in currentOrders"
          :key="order.id"
          :order="order"
          :show-action="activeTab === 'pending'"
          @click="handleOrderClick(order.id)"
          @accept="handleAcceptOrder"
          @start="handleStartOrder"
        />
      </view>
      <view v-else class="empty">
        <text class="empty-icon">📭</text>
        <text class="empty-text">{{ emptyText }}</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useOrderStore } from '@/stores/order'
import OrderCard from '@/components/order-card/order-card.vue'

const orderStore = useOrderStore()

const activeTab = ref('pending')
const activeSubTab = ref('all')

const tabs = computed(() => [
  { key: 'pending', label: '待接单', count: orderStore.pendingOrders.length },
  { key: 'accepted', label: '进行中', count: orderStore.acceptedOrders.length },
  {
    key: 'completed',
    label: '已完成',
    count:
      orderStore.completedOrders.length +
      orderStore.pendingSettlementOrders.length +
      orderStore.settledOrders.length
  }
])

const subTabs = [
  { key: 'all', label: '全部' },
  { key: 'pending_settlement', label: '待结算' },
  { key: 'settled', label: '已结算' }
]

const currentOrders = computed(() => {
  switch (activeTab.value) {
    case 'pending':
      return orderStore.pendingOrders
    case 'accepted':
      return orderStore.acceptedOrders
    case 'completed':
      if (activeSubTab.value === 'pending_settlement') {
        return orderStore.pendingSettlementOrders
      } else if (activeSubTab.value === 'settled') {
        return orderStore.settledOrders
      } else {
        return [
          ...orderStore.completedOrders,
          ...orderStore.pendingSettlementOrders,
          ...orderStore.settledOrders
        ]
      }
    default:
      return []
  }
})

const emptyText = computed(() => {
  switch (activeTab.value) {
    case 'pending':
      return '暂无待接订单'
    case 'accepted':
      return '暂无进行中的订单'
    case 'completed':
      return '暂无已完成的订单'
    default:
      return '暂无订单'
  }
})

onMounted(async () => {
  await orderStore.loadOrders()
})

const handleOrderClick = (orderId: string) => {
  uni.navigateTo({
    url: `/subPackages/order/order-detail?id=${orderId}`
  })
}

const handleAcceptOrder = async (orderId: string) => {
  uni.showModal({
    title: '确认接单',
    content: '接单后请按时完成服务',
    success: async (res) => {
      if (res.confirm) {
        try {
          await orderStore.acceptOrder(orderId)
          uni.showToast({
            title: '接单成功',
            icon: 'success'
          })
        } catch (error) {
          uni.showToast({
            title: '接单失败',
            icon: 'none'
          })
        }
      }
    }
  })
}

const handleStartOrder = async (orderId: string) => {
  uni.showModal({
    title: '确认开始服务',
    content: '请确认已到达服务地点',
    success: async (res) => {
      if (res.confirm) {
        try {
          await orderStore.startOrder(orderId)
          uni.showToast({
            title: '已开始服务',
            icon: 'success'
          })
        } catch (error) {
          uni.showToast({
            title: '操作失败',
            icon: 'none'
          })
        }
      }
    }
  })
}
</script>

<style scoped lang="scss">
.order-list-page {
  min-height: 100vh;
  background: #f9f7f5;
}

.tabs {
  display: flex;
  background: white;
  padding: 0 32rpx;
  position: sticky;
  top: 0;
  z-index: 10;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.tab-item {
  flex: 1;
  height: 96rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8rpx;
  position: relative;
  transition: all 0.3s;

  .tab-label {
    font-size: 28rpx;
    color: #999;
    font-weight: 500;
  }

  .tab-badge {
    min-width: 36rpx;
    height: 36rpx;
    padding: 0 8rpx;
    background: #d4b98c;
    color: white;
    font-size: 20rpx;
    line-height: 36rpx;
    text-align: center;
    border-radius: 18rpx;
  }

  &.active {
    .tab-label {
      color: #3a3630;
      font-weight: bold;
    }

    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 48rpx;
      height: 6rpx;
      background: #3a3630;
      border-radius: 3rpx;
    }
  }
}

.sub-tabs {
  display: flex;
  background: white;
  padding: 16rpx 32rpx;
  gap: 24rpx;
  border-bottom: 1rpx solid #f0eeeb;
}

.sub-tab-item {
  padding: 12rpx 32rpx;
  font-size: 26rpx;
  color: #999;
  border-radius: 48rpx;
  transition: all 0.3s;

  &.active {
    background: #3a3630;
    color: white;
    font-weight: 500;
  }
}

.container {
  padding: 32rpx;
}

.orders-list {
  padding-bottom: 32rpx;
}

.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 160rpx 0;

  .empty-icon {
    font-size: 128rpx;
    margin-bottom: 32rpx;
    opacity: 0.5;
  }

  .empty-text {
    font-size: 28rpx;
    color: #999;
  }
}
</style>
