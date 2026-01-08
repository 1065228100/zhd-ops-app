<template>
  <view class="income-detail-page page">
    <view class="container">
      <!-- 金额卡片 -->
      <view class="amount-card">
        <text class="amount-label">收入金额</text>
        <text class="amount-value">+¥{{ formatMoney(incomeDetail.amount) }}</text>
        <text class="amount-time">{{ incomeDetail.time }}</text>
      </view>

      <!-- 订单信息 -->
      <view class="detail-card">
        <text class="card-title">订单信息</text>
        <view class="detail-item">
          <text class="detail-label">订单编号</text>
          <text class="detail-value">{{ incomeDetail.orderNo }}</text>
        </view>
        <view class="detail-item">
          <text class="detail-label">订单金额</text>
          <text class="detail-value">¥{{ formatMoney(incomeDetail.amount) }}</text>
        </view>
        <view class="detail-item">
          <text class="detail-label">完成时间</text>
          <text class="detail-value">{{ incomeDetail.time }}</text>
        </view>
      </view>

      <!-- 结算信息 -->
      <view class="detail-card">
        <text class="card-title">结算信息</text>
        <view class="detail-item">
          <text class="detail-label">结算状态</text>
          <view class="detail-value">
            <text class="status-badge" :class="getStatusClass(incomeDetail.settlementStatus)">
              {{ getStatusText(incomeDetail.settlementStatus) }}
            </text>
          </view>
        </view>
        <view class="detail-item">
          <text class="detail-label">审核状态</text>
          <view class="detail-value">
            <text class="status-badge" :class="getAuditClass(incomeDetail.auditStatus)">
              {{ getAuditText(incomeDetail.auditStatus) }}
            </text>
          </view>
        </view>
        <view v-if="incomeDetail.settledAt" class="detail-item">
          <text class="detail-label">到账时间</text>
          <text class="detail-value">{{ incomeDetail.settledAt }}</text>
        </view>
        <view v-else class="detail-item">
          <text class="detail-label">预计到账</text>
          <text class="detail-value">审核通过后T+1到账</text>
        </view>
      </view>

      <!-- 待结算提示 -->
      <view v-if="incomeDetail.settlementStatus === 'pending_settlement'" class="notice-card">
        <text class="notice-icon">⏰</text>
        <view class="notice-content">
          <text class="notice-title">待结算</text>
          <text class="notice-text">订单已完成,正在审核中,预计1-3个工作日完成审核</text>
        </view>
      </view>

      <!-- 已结算提示 -->
      <view v-if="incomeDetail.settlementStatus === 'settled'" class="notice-card success">
        <text class="notice-icon">✅</text>
        <view class="notice-content">
          <text class="notice-title">已结算</text>
          <text class="notice-text">订单已结算,款项已到账至您的钱包余额</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { onLoad } from '@dcloudio/uni-app'

interface IncomeDetail {
  id: string
  amount: number
  time: string
  orderNo: string
  settlementStatus: 'pending_settlement' | 'settled'
  auditStatus: 'pending' | 'approved' | 'rejected'
  settledAt: string
}

const incomeDetail = ref<IncomeDetail>({
  id: '',
  amount: 0,
  time: '',
  orderNo: '',
  settlementStatus: 'pending_settlement',
  auditStatus: 'pending',
  settledAt: ''
})

let incomeId = ''

onLoad((options) => {
  if (options?.id) {
    incomeId = options.id
  }
})

// Mock数据
const mockIncomeDetails: Record<string, IncomeDetail> = {
  '1': {
    id: '1',
    amount: 800,
    time: '2023-12-09 10:30',
    orderNo: 'ORD202312090001',
    settlementStatus: 'settled',
    auditStatus: 'approved',
    settledAt: '2023-12-09 10:30'
  },
  '4': {
    id: '4',
    amount: 1200,
    time: '2023-12-07 22:15',
    orderNo: 'ORD202312070001',
    settlementStatus: 'pending_settlement',
    auditStatus: 'pending',
    settledAt: ''
  },
  '5': {
    id: '5',
    amount: 600,
    time: '2023-12-06 14:30',
    orderNo: 'ORD202312060001',
    settlementStatus: 'settled',
    auditStatus: 'approved',
    settledAt: '2023-12-06 15:00'
  }
}

const formatMoney = (amount: number) => {
  return amount.toFixed(2)
}

const getStatusClass = (status: string) => {
  const map: Record<string, string> = {
    pending_settlement: 'status-pending',
    settled: 'status-success'
  }
  return map[status] || ''
}

const getStatusText = (status: string) => {
  const map: Record<string, string> = {
    pending_settlement: '待结算',
    settled: '已结算'
  }
  return map[status] || status
}

const getAuditClass = (status: string) => {
  const map: Record<string, string> = {
    pending: 'status-pending',
    approved: 'status-success',
    rejected: 'status-error'
  }
  return map[status] || ''
}

const getAuditText = (status: string) => {
  const map: Record<string, string> = {
    pending: '审核中',
    approved: '已通过',
    rejected: '已拒绝'
  }
  return map[status] || status
}

onMounted(() => {
  if (incomeId && mockIncomeDetails[incomeId]) {
    incomeDetail.value = mockIncomeDetails[incomeId]
  }
})
</script>

<style scoped lang="scss">
.income-detail-page {
  min-height: 100vh;
  background-color: #f9f7f5;
}

.navbar {
  position: sticky;
  top: 0;
  left: 0;
  right: 0;
  background-color: white;
  border-bottom: 2rpx solid #f0eeeb;
  z-index: 100;
}

.navbar-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 88rpx;
  padding: 0 32rpx;
}

.navbar-back {
  font-size: 48rpx;
  color: #3a3630;
  width: 48rpx;
  cursor: pointer;
}

.navbar-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #2c2c2c;
  flex: 1;
  text-align: center;
}

.container {
  padding: 32rpx;
}

.amount-card {
  background: linear-gradient(135deg, #738b70, #43a047);
  border-radius: 24rpx;
  padding: 80rpx 32rpx;
  text-align: center;
  color: white;
  margin-bottom: 32rpx;
}

.amount-label {
  font-size: 28rpx;
  opacity: 0.9;
  margin-bottom: 16rpx;
  display: block;
}

.amount-value {
  font-size: 96rpx;
  font-weight: bold;
  margin-bottom: 24rpx;
  display: block;
}

.amount-time {
  font-size: 24rpx;
  opacity: 0.9;
  display: block;
}

.detail-card {
  background-color: white;
  border-radius: 24rpx;
  padding: 32rpx;
  margin-bottom: 32rpx;
}

.card-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #2c2c2c;
  margin-bottom: 32rpx;
  padding-bottom: 16rpx;
  border-bottom: 2rpx solid #f0eeeb;
  display: block;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24rpx 0;
  border-bottom: 2rpx solid #f0eeeb;
}

.detail-item:last-child {
  border-bottom: none;
}

.detail-label {
  font-size: 28rpx;
  color: #999;
}

.detail-value {
  font-size: 28rpx;
  color: #2c2c2c;
  font-weight: 500;
}

.status-badge {
  font-size: 24rpx;
  padding: 8rpx 24rpx;
  border-radius: 8rpx;
  font-weight: 500;
}

.status-badge.status-pending {
  background-color: #fff3e0;
  color: #f57c00;
}

.status-badge.status-success {
  background-color: #e8f5e9;
  color: #2e7d32;
}

.status-badge.status-error {
  background-color: #ffebee;
  color: #c62828;
}

.notice-card {
  background-color: #fff3e0;
  border-radius: 24rpx;
  padding: 32rpx;
  display: flex;
  gap: 24rpx;
  border-left: 8rpx solid #f57c00;
}

.notice-card.success {
  background-color: #e8f5e9;
  border-left-color: #2e7d32;
}

.notice-icon {
  font-size: 64rpx;
  flex-shrink: 0;
}

.notice-content {
  flex: 1;
}

.notice-title {
  font-size: 28rpx;
  font-weight: 600;
  color: #2c2c2c;
  margin-bottom: 8rpx;
  display: block;
}

.notice-text {
  font-size: 24rpx;
  color: #999;
  line-height: 1.6;
  display: block;
}
</style>
