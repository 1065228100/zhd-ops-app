<template>
  <view class="order-card" @click="handleClick">
    <image v-if="order.image" :src="order.image" class="order-image" mode="aspectFill" />
    <view
      v-if="order.image && (order.status === 'pending_settlement' || order.status === 'settled')"
      class="settlement-badge"
    >
      <text v-if="order.status === 'pending_settlement'" class="badge pending">待结算</text>
      <text v-else class="badge settled">已结算</text>
    </view>

    <view class="order-content">
      <view class="order-header">
        <view class="order-title">
          <text class="banquet-type">{{ order.banquetType || '订单' }}</text>
          <text v-if="order.dishCount" class="dish-count">
            {{ order.dishCount }}道菜 · {{ order.guests }}人
          </text>
        </view>
        <StatusBadge :status="order.status" />
      </view>

      <view class="order-info">
        <view class="info-row">
          <view class="info-icon i-carbon-calendar"></view>
          <text class="info-text">{{ order.date }} {{ order.time }}</text>
        </view>
        <view class="info-row">
          <view class="info-icon i-carbon-location"></view>
          <text class="info-text">{{ order.location }}</text>
        </view>
        <view
          v-if="order.headChefRequired || order.chefRequired || order.serverRequired"
          class="info-row staffing"
        >
          <view v-if="order.headChefRequired" class="staff-tag head-chef">
            <view class="staff-icon i-mdi-chef-hat"></view>
            <text class="staff-text">主厨 x{{ order.headChefRequired }}</text>
            <text class="staff-price">¥{{ order.headChefFee || 800 }}</text>
          </view>
          <view v-if="order.chefRequired" class="staff-tag chef">
            <view class="staff-icon i-mdi-chef-hat"></view>
            <text class="staff-text">帮厨 x{{ order.chefRequired }}</text>
            <text class="staff-price">¥{{ order.chefFee || 300 }}</text>
          </view>
          <view v-if="order.serverRequired" class="staff-tag server">
            <view class="staff-icon i-mdi-account"></view>
            <text class="staff-text">服务员 x{{ order.serverRequired }}</text>
            <text class="staff-price">¥{{ order.serverFee || 200 }}</text>
          </view>
        </view>
        <view v-if="order.chefSkills?.length || order.serverSkills?.length" class="info-row skills">
          <view class="skills-tags">
            <text
              v-for="(skill, index) in order.chefSkills.slice(0, 3)"
              :key="index"
              class="skill-tag-small chef"
            >
              {{ skill }}
            </text>
          </view>
          <view class="skills-tags">
            <text
              v-for="(skill, index) in order.serverSkills.slice(0, 3)"
              :key="index"
              class="skill-tag-small server"
            >
              {{ skill }}
            </text>
          </view>
        </view>
      </view>

      <view class="order-footer">
        <view class="order-fee">
          <text class="fee-label">报酬</text>
          <text class="fee-amount"
            >¥{{ order.type === 'server' && order.serverFee ? order.serverFee : order.fee }}</text
          >
        </view>
        <view v-if="showAction && !readonly" class="order-action">
          <button
            v-if="order.status === 'pending'"
            class="btn-action btn-accept"
            @click.stop="handleAccept"
          >
            立即接单
          </button>
          <button
            v-else-if="order.status === 'accepted'"
            class="btn-action btn-start"
            @click.stop="handleStart"
          >
            开始服务
          </button>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import StatusBadge from '@/components/status-badge/status-badge.vue'
import type { Order } from '@/types/order'

interface Props {
  order: Order
  showAction?: boolean
  readonly?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  showAction: true,
  readonly: false
})

const emit = defineEmits<{
  click: []
  accept: [orderId: string]
  start: [orderId: string]
}>()

const handleClick = () => {
  emit('click')
}

const handleAccept = () => {
  emit('accept', props.order.id)
}

const handleStart = () => {
  emit('start', props.order.id)
}
</script>

<style scoped lang="scss">
.order-card {
  background: white;
  border-radius: 24rpx;
  overflow: hidden;
  margin-bottom: 24rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
  transition: all 0.3s;
  position: relative;

  &:active {
    transform: scale(0.98);
    box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.12);
  }
}

.order-image {
  width: 100%;
  height: 360rpx;
  background: linear-gradient(135deg, #f5f5f5, #e0e0e0);
}

.settlement-badge {
  position: absolute;
  top: 24rpx;
  right: 24rpx;
  z-index: 1;

  .badge {
    display: inline-block;
    padding: 8rpx 24rpx;
    border-radius: 48rpx;
    font-size: 22rpx;
    font-weight: bold;
    backdrop-filter: blur(20rpx);
    box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.15);

    &.pending {
      background: rgba(255, 152, 0, 0.95);
      color: white;
    }

    &.settled {
      background: rgba(76, 175, 80, 0.95);
      color: white;
    }
  }
}

.order-content {
  padding: 32rpx;
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 24rpx;
}

.order-title {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.banquet-type {
  font-size: 32rpx;
  font-weight: bold;
  color: #2c2c2c;
}

.dish-count {
  font-size: 24rpx;
  color: #999;
}

.order-info {
  margin-bottom: 24rpx;
}

.info-row {
  display: flex;
  align-items: center;
  margin-bottom: 16rpx;

  &:last-child {
    margin-bottom: 0;
  }
}

.info-icon {
  width: 32rpx;
  height: 32rpx;
  margin-right: 16rpx;
  background-color: #8b7d6b;
  opacity: 0.8;
}

.info-text {
  font-size: 26rpx;
  color: #777;
  flex: 1;
}

.info-row.staffing {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
  padding: 16rpx 0;
  border-top: 1rpx solid #f0eeeb;
  margin-top: 16rpx;
}

.staff-tag {
  display: flex;
  align-items: center;
  gap: 8rpx;
  padding: 8rpx 16rpx;
  border-radius: 8rpx;
  border: 1rpx solid;

  &.head-chef {
    background: rgba(255, 152, 0, 0.1);
    border-color: rgba(255, 152, 0, 0.3);

    .staff-icon {
      background-color: #ff9800;
    }

    .staff-text,
    .staff-price {
      color: #ff9800;
    }
  }

  &.chef {
    background: rgba(76, 175, 80, 0.1);
    border-color: rgba(76, 175, 80, 0.3);

    .staff-icon {
      background-color: #4caf50;
    }

    .staff-text,
    .staff-price {
      color: #4caf50;
    }
  }

  &.server {
    background: rgba(33, 150, 243, 0.1);
    border-color: rgba(33, 150, 243, 0.3);

    .staff-icon {
      background-color: #2196f3;
    }

    .staff-text,
    .staff-price {
      color: #2196f3;
    }
  }
}

.staff-icon {
  width: 28rpx;
  height: 28rpx;
}

.staff-text {
  font-size: 24rpx;
  font-weight: 500;
}

.staff-price {
  font-size: 24rpx;
  font-weight: 600;
}

.info-row.skills {
  display: block;
  padding-top: 16rpx;
}

.skills-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 12rpx;
  margin-bottom: 16rpx;
}

.skill-tag-small {
  display: inline-block;
  padding: 4rpx 16rpx;
  border-radius: 8rpx;
  font-size: 22rpx;
  font-weight: 500;

  &.chef {
    background: rgba(212, 185, 140, 0.15);
    color: #8b7d6b;
    border: 1rpx solid rgba(212, 185, 140, 0.3);
  }

  &.server {
    background: rgba(115, 139, 112, 0.15);
    color: #738b70;
    border: 1rpx solid rgba(115, 139, 112, 0.3);
  }
}

.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 24rpx;
  border-top: 1rpx solid #f0eeeb;
}

.order-fee {
  display: flex;
  align-items: baseline;
  gap: 8rpx;
}

.fee-label {
  font-size: 24rpx;
  color: #bbb;
}

.fee-amount {
  font-size: 40rpx;
  font-weight: bold;
  color: #8b7d6b;
}

.order-action {
  .btn-action {
    height: 64rpx;
    padding: 0 32rpx;
    border-radius: 48rpx;
    font-size: 26rpx;
    font-weight: 500;
    border: none;
    line-height: 64rpx;

    &.btn-accept {
      background: #3a3630;
      color: white;
    }

    &.btn-start {
      background: white;
      color: #3a3630;
      border: 2rpx solid #3a3630;
    }
  }
}
</style>
