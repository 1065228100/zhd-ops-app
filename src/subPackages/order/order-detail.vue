<template>
  <view class="order-detail-page">
    <view v-if="order" class="content">
      <!-- 状态区域 -->
      <view class="status-section">
        <StatusBadge :status="order.status" />
        <text class="status-text">{{ getStatusDescription(order.status) }}</text>
      </view>

      <!-- 基本信息 -->
      <view class="card">
        <view class="card-title">基本信息</view>
        <view class="info-list">
          <view class="info-item">
            <text class="info-label">订单号</text>
            <text class="info-value">{{ order.id }}</text>
          </view>
          <view class="info-item">
            <text class="info-label">服务时间</text>
            <text class="info-value">{{ order.date }} {{ order.time }}</text>
          </view>
          <view class="info-item location-item" @click="handleOpenLocation">
            <text class="info-label">服务地点</text>
            <view class="info-value location-value">
              <text class="location-text">{{ order.location }}</text>
              <view class="i-carbon-location location-icon" />
            </view>
          </view>
          <view class="info-item">
            <text class="info-label">服务人数</text>
            <text class="info-value">{{ order.guests }}人</text>
          </view>
          <view class="info-item">
            <text class="info-label">服务报酬</text>
            <text class="info-value fee-value">¥{{ order.fee }}</text>
          </view>
        </view>
      </view>

      <!-- 菜单详情 -->
      <view v-if="order.menu" class="card">
        <view class="card-title">菜单详情</view>
        <view class="menu-list">
          <view v-for="(dish, index) in order.menu" :key="index" class="menu-item">
            <text class="menu-number">{{ index + 1 }}</text>
            <text class="menu-name">{{ dish }}</text>
          </view>
        </view>
      </view>

      <!-- 特殊要求 -->
      <view v-if="order.requirements" class="card">
        <view class="card-title">特殊要求</view>
        <text class="requirements-text">{{ order.requirements }}</text>
      </view>

      <!-- 食材配送 -->
      <view v-if="order.ingredients" class="card">
        <view class="card-title">食材配送</view>
        <text class="ingredients-text">{{ order.ingredients }}</text>
      </view>

      <!-- 联系方式 -->
      <view v-if="order.contact" class="card">
        <view class="card-title">联系方式</view>
        <view class="contact-info">
          <view class="contact-item">
            <text class="contact-label">联系人</text>
            <text class="contact-value">{{ order.contact.name }}</text>
          </view>
          <view class="contact-item">
            <text class="contact-label">电话</text>
            <view class="contact-phone">
              <text class="contact-value">{{ order.contact.phone }}</text>
              <button class="btn-call" @click="handleCall">拨打电话</button>
            </view>
          </view>
        </view>
      </view>

      <!-- 技能要求 -->
      <view v-if="order.chefSkills?.length || order.serverSkills?.length" class="card">
        <view class="card-title">技能要求</view>
        <view v-if="order.chefSkills?.length" class="skills-section">
          <text class="skills-label">厨师技能</text>
          <view class="skills-tags">
            <text
              v-for="(skill, index) in order.chefSkills"
              :key="'chef-' + index"
              class="skill-tag chef"
            >
              {{ skill }}
            </text>
          </view>
        </view>
        <view v-if="order.serverSkills?.length" class="skills-section">
          <text class="skills-label">服务员技能</text>
          <view class="skills-tags">
            <text
              v-for="(skill, index) in order.serverSkills"
              :key="'server-' + index"
              class="skill-tag server"
            >
              {{ skill }}
            </text>
          </view>
        </view>
      </view>

      <!-- 结算信息 -->
      <view
        v-if="order.status === 'pending_settlement' || order.status === 'settled'"
        class="card settlement-card"
      >
        <view class="card-title">结算信息</view>
        <view class="info-list">
          <view class="info-item">
            <text class="info-label">结算金额</text>
            <text class="info-value fee-value">¥{{ order.fee }}</text>
          </view>
          <view class="info-item">
            <text class="info-label">结算状态</text>
            <text class="info-value">
              <text :class="['status-badge', getSettlementClass(order.status)]">
                {{ getSettlementText(order.status) }}
              </text>
            </text>
          </view>
          <view class="info-item">
            <text class="info-label">审核状态</text>
            <text class="info-value">
              <text :class="['status-badge', getAuditClass(order.auditStatus)]">
                {{ getAuditText(order.auditStatus) }}
              </text>
            </text>
          </view>
          <view v-if="order.settledAt" class="info-item">
            <text class="info-label">审核时间</text>
            <text class="info-value">{{ order.settledAt }}</text>
          </view>
        </view>

        <view v-if="order.status === 'settled'" class="settlement-notice">
          <text class="notice-icon">✅</text>
          <view class="notice-text">
            <text class="notice-title">资金已入账</text>
            <text class="notice-desc">订单结算金额已进入您的钱包,可在「我的钱包」中查看</text>
          </view>
        </view>

        <view v-if="order.status === 'pending_settlement'" class="settlement-notice pending">
          <text class="notice-icon">⏰</text>
          <view class="notice-text">
            <text class="notice-title">待结算</text>
            <text class="notice-desc">订单已完成,正在审核中,预计1-3个工作日完成审核并到账</text>
          </view>
        </view>
      </view>

      <!-- 客户评价 -->
      <view v-if="order.rating" class="card">
        <view class="card-title">客户评价</view>
        <view class="rating-content">
          <view class="rating-stars">
            <text v-for="i in 5" :key="i" class="star" :class="{ active: i <= order.rating.stars }">
              ★
            </text>
            <text class="rating-score">{{ order.rating.stars }}.0</text>
          </view>
          <text class="rating-comment">{{ order.rating.comment }}</text>
        </view>
      </view>

      <!-- 操作按钮 -->
      <view class="action-buttons">
        <button v-if="order.status === 'pending'" class="btn-primary w-full" @click="handleAccept">
          确认接单
        </button>

        <template v-else-if="order.status === 'accepted'">
          <view class="button-group">
            <button class="btn-primary flex-1" @click="handleStart">开始服务</button>
            <button class="btn-outline flex-1" @click="handleCancel">取消订单</button>
          </view>
        </template>

        <button
          v-else-if="order.status === 'in_progress'"
          class="btn-primary w-full"
          @click="handleComplete"
        >
          完成服务
        </button>
      </view>
    </view>

    <!-- 加载中 -->
    <view v-else class="loading">
      <text class="loading-icon">⏳</text>
      <text class="loading-text">加载中...</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { useOrderStore } from '@/stores/order'
import { getOrderStatusDescription } from '@/utils/order-helpers'
import StatusBadge from '@/components/status-badge/status-badge.vue'
import type { Order, AuditStatus, OrderStatus } from '@/types/order'

const orderStore = useOrderStore()
const order = ref<Order | null>(null)

onLoad(async (options) => {
  const orderId = options?.id as string
  if (orderId) {
    order.value = await orderStore.getOrderById(orderId)
  }
})

const getStatusDescription = (status: OrderStatus) => {
  return getOrderStatusDescription(status)
}

const getSettlementClass = (status: OrderStatus) => {
  const map: Record<string, string> = {
    pending_settlement: 'status-pending',
    settled: 'status-success'
  }
  return map[status] || ''
}

const getSettlementText = (status: OrderStatus) => {
  const map: Record<string, string> = {
    pending_settlement: '待结算',
    settled: '已结算'
  }
  return map[status] || status
}

const getAuditClass = (status?: AuditStatus) => {
  if (!status) return ''
  const map: Record<AuditStatus, string> = {
    pending: 'status-pending',
    approved: 'status-success',
    rejected: 'status-error'
  }
  return map[status] || ''
}

const getAuditText = (status?: AuditStatus) => {
  if (!status) return ''
  const map: Record<AuditStatus, string> = {
    pending: '审核中',
    approved: '已通过',
    rejected: '已拒绝'
  }
  return map[status] || status
}

const handleAccept = async () => {
  uni.showModal({
    title: '确认接单',
    content: '接单后请按时完成服务',
    success: async (res) => {
      if (res.confirm && order.value) {
        try {
          await orderStore.acceptOrder(order.value.id)
          order.value.status = 'accepted'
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

const handleStart = async () => {
  uni.showModal({
    title: '确认开始服务',
    content: '请确认已到达服务地点',
    success: async (res) => {
      if (res.confirm && order.value) {
        try {
          await orderStore.startOrder(order.value.id)
          order.value.status = 'in_progress'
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

const handleComplete = async () => {
  uni.showModal({
    title: '确认完成服务',
    content: '完成后订单将进入结算流程',
    success: async (res) => {
      if (res.confirm && order.value) {
        try {
          await orderStore.completeOrder(order.value.id)
          order.value.status = 'pending_settlement'
          order.value.auditStatus = 'pending'

          // 模拟自动审核
          setTimeout(async () => {
            if (order.value) {
              await orderStore.autoAuditSettlement(order.value.id)
              order.value = await orderStore.getOrderById(order.value.id)
            }
          }, 2000)

          uni.showToast({
            title: '服务已完成',
            icon: 'success'
          })

          setTimeout(() => {
            uni.navigateBack()
          }, 1500)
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

const handleCancel = async () => {
  uni.showModal({
    title: '取消订单',
    editable: true,
    placeholderText: '请输入取消原因',
    success: async (res) => {
      if (res.confirm && order.value) {
        const reason = res.content || '用户取消'
        try {
          await orderStore.cancelOrder(order.value.id, reason)
          uni.showToast({
            title: '订单已取消',
            icon: 'success'
          })
          setTimeout(() => {
            uni.navigateBack()
          }, 1500)
        } catch (error) {
          uni.showToast({
            title: '取消失败',
            icon: 'none'
          })
        }
      }
    }
  })
}

const handleCall = () => {
  if (order.value?.contact?.phone) {
    uni.makePhoneCall({
      phoneNumber: order.value.contact.phone
    })
  }
}

const handleOpenLocation = () => {
  if (!order.value?.location) {
    uni.showToast({
      title: '暂无位置信息',
      icon: 'none'
    })
    return
  }

  const location = order.value.location

  // 如果有经纬度，直接打开地图
  if (order.value.latitude && order.value.longitude) {
    uni.openLocation({
      latitude: order.value.latitude,
      longitude: order.value.longitude,
      name: location,
      address: location,
      scale: 18
    })
    return
  }

  // 没有经纬度，让用户选择地图应用打开
  // #ifdef MP-WEIXIN
  // 微信小程序：使用地址解析后打开
  const encodedAddress = encodeURIComponent(location)
  uni.showActionSheet({
    itemList: ['高德地图', '腾讯地图', '百度地图'],
    success: (res) => {
      let url = ''
      switch (res.tapIndex) {
        case 0: // 高德地图
          url = `https://uri.amap.com/search?keyword=${encodedAddress}`
          break
        case 1: // 腾讯地图
          url = `https://apis.map.qq.com/uri/v1/search?keyword=${encodedAddress}&referer=myapp`
          break
        case 2: // 百度地图
          url = `https://api.map.baidu.com/place/search?query=${encodedAddress}&output=html`
          break
      }
      if (url) {
        // 复制地址并提示用户在浏览器打开
        uni.setClipboardData({
          data: url,
          success: () => {
            uni.showToast({
              title: '链接已复制，请在浏览器打开',
              icon: 'none',
              duration: 2000
            })
          }
        })
      }
    }
  })
  // #endif

  // #ifdef APP-PLUS
  // APP端：直接调用系统地图
  const encodedAddr = encodeURIComponent(location)
  plus.runtime.openURL(`https://uri.amap.com/search?keyword=${encodedAddr}`)
  // #endif

  // #ifdef H5
  // H5端：打开高德地图网页版
  const addr = encodeURIComponent(location)
  window.open(`https://uri.amap.com/search?keyword=${addr}`, '_blank')
  // #endif
}
</script>

<style scoped lang="scss">
.order-detail-page {
  min-height: 100vh;
  background: #f9f7f5;
}

.content {
  padding: 32rpx;
  padding-bottom: 160rpx;
}

.status-section {
  text-align: center;
  padding: 64rpx 0;
  background: white;
  border-radius: 24rpx;
  margin-bottom: 24rpx;

  .status-text {
    display: block;
    margin-top: 24rpx;
    font-size: 26rpx;
    color: #999;
  }
}

.card {
  background: white;
  border-radius: 24rpx;
  padding: 32rpx;
  margin-bottom: 24rpx;

  .card-title {
    font-size: 32rpx;
    font-weight: bold;
    color: #2c2c2c;
    margin-bottom: 32rpx;
  }
}

.info-list {
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.info-label {
  font-size: 28rpx;
  color: #999;
}

.info-value {
  font-size: 28rpx;
  color: #2c2c2c;
  font-weight: 500;
  text-align: right;
  flex: 1;
  margin-left: 32rpx;
}

.location-item {
  align-items: flex-start;
}

.location-value {
  display: flex;
  align-items: flex-start;
  justify-content: flex-end;
  gap: 8rpx;
  color: #3a3630;
}

.location-text {
  text-align: right;
  line-height: 1.5;
}

.location-icon {
  width: 32rpx;
  height: 32rpx;
  color: #8b7d6b;
  flex-shrink: 0;
  margin-top: 6rpx;
}

.fee-value {
  font-size: 36rpx;
  color: #8b7d6b;
  font-weight: bold;
}

.menu-list {
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 24rpx;
}

.menu-number {
  width: 48rpx;
  height: 48rpx;
  border-radius: 50%;
  background: rgba(58, 54, 48, 0.1);
  color: #3a3630;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24rpx;
  font-weight: bold;
  flex-shrink: 0;
}

.menu-name {
  font-size: 28rpx;
  color: #2c2c2c;
}

.requirements-text,
.ingredients-text {
  display: block;
  font-size: 28rpx;
  color: #777;
  line-height: 1.6;
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}

.contact-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.contact-phone {
  display: flex;
  align-items: center;
  gap: 16rpx;
  flex: 1;
  justify-content: flex-end;
}

.contact-label {
  font-size: 28rpx;
  color: #999;
}

.contact-value {
  font-size: 28rpx;
  color: #2c2c2c;
  font-weight: 500;
}

.btn-call {
  height: 56rpx;
  padding: 0 24rpx;
  background: white;
  color: #3a3630;
  border: 2rpx solid #3a3630;
  border-radius: 48rpx;
  font-size: 24rpx;
  line-height: 56rpx;
}

.skills-section {
  margin-bottom: 32rpx;

  &:last-child {
    margin-bottom: 0;
  }
}

.skills-label {
  display: block;
  font-size: 26rpx;
  font-weight: 500;
  color: #2c2c2c;
  margin-bottom: 16rpx;
}

.skills-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
}

.skill-tag {
  display: inline-block;
  padding: 12rpx 24rpx;
  border-radius: 16rpx;
  font-size: 24rpx;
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

.settlement-card {
  border: 2rpx solid #3a3630;
}

.status-badge {
  font-size: 24rpx;
  padding: 8rpx 24rpx;
  border-radius: 8rpx;
  font-weight: 500;

  &.status-pending {
    background: rgba(212, 185, 140, 0.15);
    color: #d4b98c;
  }

  &.status-success {
    background: rgba(115, 139, 112, 0.15);
    color: #738b70;
  }

  &.status-error {
    background: rgba(148, 106, 106, 0.15);
    color: #946a6a;
  }
}

.settlement-notice {
  margin-top: 32rpx;
  padding: 32rpx;
  background: rgba(115, 139, 112, 0.1);
  border-radius: 16rpx;
  border-left: 8rpx solid #738b70;
  display: flex;
  gap: 24rpx;

  &.pending {
    background: rgba(212, 185, 140, 0.1);
    border-left-color: #d4b98c;
  }

  .notice-icon {
    font-size: 48rpx;
    flex-shrink: 0;
  }

  .notice-text {
    flex: 1;

    .notice-title {
      display: block;
      font-size: 28rpx;
      font-weight: bold;
      color: #2c2c2c;
      margin-bottom: 8rpx;
    }

    .notice-desc {
      display: block;
      font-size: 24rpx;
      color: #777;
      line-height: 1.6;
    }
  }
}

.rating-content {
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}

.rating-stars {
  display: flex;
  align-items: center;
  gap: 8rpx;

  .star {
    font-size: 48rpx;
    color: #e8e6e3;

    &.active {
      color: #d4b98c;
    }
  }

  .rating-score {
    font-size: 32rpx;
    font-weight: bold;
    color: #2c2c2c;
    margin-left: 16rpx;
  }
}

.rating-comment {
  display: block;
  font-size: 28rpx;
  color: #777;
  line-height: 1.6;
}

.action-buttons {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 32rpx;
  background: white;
  box-shadow: 0 -4rpx 16rpx rgba(0, 0, 0, 0.08);
}

.button-group {
  display: flex;
  gap: 24rpx;
}

.flex-1 {
  flex: 1;
}

.btn-primary {
  line-height: 2;
  background: #3a3630;
  color: white;
  border-radius: 24rpx;
  font-size: 32rpx;
  border: none;
  font-weight: 500;
}

.btn-outline {
  background: white;
  color: #3a3630;
  border: 2rpx solid #3a3630;
  border-radius: 24rpx;
  font-size: 32rpx;
  font-weight: 500;
  line-height: 2;
}

.loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 160rpx 0;

  .loading-icon {
    font-size: 128rpx;
    margin-bottom: 32rpx;
  }

  .loading-text {
    font-size: 28rpx;
    color: #999;
  }
}
</style>
