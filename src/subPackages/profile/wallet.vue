<template>
  <view class="wallet-page">
    <!-- Wallet Header -->
    <view class="wallet-header">
      <view class="balance-display">
        <text class="balance-label">可用余额(元)</text>
        <text class="balance-amount">{{ formatMoney(balance) }}</text>
      </view>
      <button class="btn btn-primary btn-large" @click="handleWithdraw">提现</button>
    </view>

    <view class="container">
      <!-- Stats Cards -->
      <view class="stats-cards">
        <view class="stat-card">
          <text class="stat-value">¥{{ formatMoney(totalEarned) }}</text>
          <text class="stat-label">累计收入</text>
        </view>
        <view class="stat-card">
          <text class="stat-value">¥{{ formatMoney(totalWithdrawn) }}</text>
          <text class="stat-label">累计提现</text>
        </view>
      </view>

      <!-- Bank Card Management -->
      <view class="menu-section">
        <view class="menu-item" @click="handleNavigate('/subPackages/profile/bank-card-list')">
          <view class="menu-icon i-carbon-wallet"></view>
          <text class="menu-label">银行卡管理</text>
          <text class="menu-arrow">→</text>
        </view>
      </view>

      <!-- Section Header -->
      <view class="section-header">
        <text class="section-title">收支明细</text>
      </view>

      <!-- Tabs -->
      <view class="tabs">
        <view
          v-for="tab in tabs"
          :key="tab.key"
          class="tab-item"
          :class="{ active: activeTab === tab.key }"
          @click="handleTabChange(tab.key)"
        >
          <text>{{ tab.label }}</text>
        </view>
      </view>

      <!-- Records List -->
      <view v-if="currentRecords.length > 0" class="records-list">
        <view
          v-for="record in currentRecords"
          :key="record.id"
          class="record-item"
          @click="handleRecordClick(record)"
        >
          <view class="record-info">
            <text class="record-title">{{ record.title }}</text>
            <view class="record-meta">
              <text class="record-time">{{ record.time }}</text>
              <text v-if="record.orderNo" class="record-order">订单号: {{ record.orderNo }}</text>
            </view>
            <view v-if="record.status" class="record-status">
              <text class="status-badge" :class="getStatusClass(record.status)">
                {{ record.statusText || getStatusText(record.status) }}
              </text>
            </view>
            <view v-else-if="record.settlementStatus" class="record-status">
              <text class="status-badge" :class="getStatusClass(record.settlementStatus)">
                {{ getStatusText(record.settlementStatus) }}
              </text>
              <text
                v-if="record.auditStatus"
                class="status-badge"
                :class="getAuditClass(record.auditStatus)"
              >
                {{ getAuditText(record.auditStatus) }}
              </text>
            </view>
          </view>
          <text class="record-amount" :class="record.type === 'income' ? 'income' : 'expense'">
            {{ record.type === 'income' ? '+' : '-' }}￥{{ formatMoney(record.amount) }}
          </text>
        </view>

        <!-- Load More Indicator -->
        <view class="load-more">
          <text v-if="isLoading" class="load-more-text">加载中...</text>
          <text v-else-if="hasNoMore" class="load-more-text">没有更多了</text>
        </view>
      </view>

      <!-- Empty State -->
      <view v-else-if="!isLoading" class="empty">
        <view class="empty-icon i-carbon-money"></view>
        <text class="empty-text">暂无记录</text>
      </view>

      <!-- Initial Loading -->
      <view v-else class="empty">
        <text class="empty-text">加载中...</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { onShow, onReachBottom } from '@dcloudio/uni-app'
import { formatMoney } from '@/utils/format-helpers'
import {
  getUserStats,
  getWithdrawPage,
  getIncomePage,
  type UserStats,
  type WithdrawRecord,
  type WithdrawPageParams,
  type IncomeRecord,
  type IncomePageParams,
  WithdrawStatus,
  IncomeStatus
} from '@/api/user'
import dayjs from 'dayjs'

// 收益统计数据
const statsData = ref<UserStats | null>(null)
const statsLoading = ref(false)

// 提现记录数据
const withdrawRecords = ref<WithdrawRecord[]>([])
const withdrawTotal = ref(0)
const withdrawLoading = ref(false)

// 收益记录数据
const incomeRecords = ref<IncomeRecord[]>([])
const incomeTotal = ref(0)
const incomeLoading = ref(false)
const incomePageNo = ref(1)

// 分页配置
const pageSize = ref(10)

// 提现分页
const withdrawPageNo = ref(1)

const activeTab = ref('all')

const tabs = [
  { key: 'all', label: '全部' },
  { key: 'income', label: '收入' },
  { key: 'withdraw', label: '提现' }
]

// 当前是否正在加载
const isLoading = computed(() => {
  if (activeTab.value === 'withdraw') return withdrawLoading.value
  if (activeTab.value === 'income') return incomeLoading.value
  return withdrawLoading.value || incomeLoading.value
})

// 是否已加载全部数据
const hasNoMore = computed(() => {
  if (activeTab.value === 'withdraw') {
    return withdrawRecords.value.length >= withdrawTotal.value && withdrawRecords.value.length > 0
  }
  if (activeTab.value === 'income') {
    return incomeRecords.value.length >= incomeTotal.value && incomeRecords.value.length > 0
  }
  // 全部tab：两个列表都加载完毕
  const incomeNoMore = incomeRecords.value.length >= incomeTotal.value
  const withdrawNoMore = withdrawRecords.value.length >= withdrawTotal.value
  return (
    incomeNoMore &&
    withdrawNoMore &&
    (incomeRecords.value.length > 0 || withdrawRecords.value.length > 0)
  )
})

// 从统计数据中获取余额和累计数据
const balance = computed(() => statsData.value?.availableIncome || 0)
const totalEarned = computed(() => statsData.value?.totalIncome || 0)
const totalWithdrawn = computed(() => statsData.value?.withdrawnIncome || 0)

/**
 * 加载收益统计数据
 */
const loadStatsData = async () => {
  statsLoading.value = true
  try {
    const res = await getUserStats()
    statsData.value = res.data
  } catch (error) {
    console.error('加载收益统计失败:', error)
  } finally {
    statsLoading.value = false
  }
}

/**
 * 加载提现记录
 */
const loadWithdrawRecords = async (isLoadMore = false) => {
  if (withdrawLoading.value) return

  if (!isLoadMore) {
    withdrawPageNo.value = 1
  }

  withdrawLoading.value = true
  try {
    const params: WithdrawPageParams = {
      pageNo: withdrawPageNo.value,
      pageSize: pageSize.value
    }

    // 根据tab过滤状态
    if (activeTab.value === 'withdraw') {
      // 提现tab不需要传状态，默认查询所有提现记录
    }

    const res = await getWithdrawPage(params)

    if (isLoadMore) {
      withdrawRecords.value = [...withdrawRecords.value, ...res.data.result]
    } else {
      withdrawRecords.value = res.data.result
    }
    withdrawTotal.value = res.data.total
  } catch (error) {
    console.error('加载提现记录失败:', error)
    uni.showToast({
      title: '加载失败',
      icon: 'none'
    })
  } finally {
    withdrawLoading.value = false
  }
}

/**
 * 加载收益记录
 */
const loadIncomeRecords = async (isLoadMore = false) => {
  if (incomeLoading.value) return

  if (!isLoadMore) {
    incomePageNo.value = 1
  }

  incomeLoading.value = true
  try {
    const params: IncomePageParams = {
      pageNo: incomePageNo.value,
      pageSize: pageSize.value
    }

    const res = await getIncomePage(params)

    if (isLoadMore) {
      incomeRecords.value = [...incomeRecords.value, ...res.data.result]
    } else {
      incomeRecords.value = res.data.result
    }
    incomeTotal.value = res.data.total
  } catch (error) {
    console.error('加载收益记录失败:', error)
    uni.showToast({
      title: '加载失败',
      icon: 'none'
    })
  } finally {
    incomeLoading.value = false
  }
}

// 页面显示时加载数据
onShow(() => {
  loadStatsData()
  if (activeTab.value === 'withdraw') {
    loadWithdrawRecords()
  } else if (activeTab.value === 'income') {
    loadIncomeRecords()
  } else if (activeTab.value === 'all') {
    // 全部tab需要同时加载收益和提现记录
    loadIncomeRecords()
    loadWithdrawRecords()
  }
})

// 监听tab切换
const handleTabChange = (tabKey: string) => {
  activeTab.value = tabKey
  if (tabKey === 'withdraw') {
    if (withdrawRecords.value.length === 0) {
      loadWithdrawRecords()
    }
  } else if (tabKey === 'income') {
    if (incomeRecords.value.length === 0) {
      loadIncomeRecords()
    }
  } else if (tabKey === 'all') {
    // 全部tab需要同时加载
    if (incomeRecords.value.length === 0) {
      loadIncomeRecords()
    }
    if (withdrawRecords.value.length === 0) {
      loadWithdrawRecords()
    }
  }
}

// 页面触底加载更多
onReachBottom(() => {
  if (isLoading.value || hasNoMore.value) return

  if (activeTab.value === 'withdraw') {
    withdrawPageNo.value++
    loadWithdrawRecords(true)
  } else if (activeTab.value === 'income') {
    incomePageNo.value++
    loadIncomeRecords(true)
  } else if (activeTab.value === 'all') {
    // 全部tab：分别加载两个列表的下一页
    const incomeHasMore = incomeRecords.value.length < incomeTotal.value
    const withdrawHasMore = withdrawRecords.value.length < withdrawTotal.value

    if (incomeHasMore) {
      incomePageNo.value++
      loadIncomeRecords(true)
    }
    if (withdrawHasMore) {
      withdrawPageNo.value++
      loadWithdrawRecords(true)
    }
  }
})

interface TransactionRecord {
  id: number
  type: 'income' | 'withdraw'
  title: string
  amount: number
  time: string
  orderNo?: string
  settlementStatus?: 'pending_settlement' | 'settled'
  auditStatus?: 'pending' | 'approved' | 'rejected'
  settledAt?: string
}

// 模拟交易记录
const allRecords = ref<TransactionRecord[]>([
  {
    id: 1,
    type: 'income',
    title: '订单收入',
    amount: 800,
    time: '2023-12-09 10:30',
    orderNo: 'ORD202312090001',
    settlementStatus: 'settled',
    auditStatus: 'approved',
    settledAt: '2023-12-09 10:30'
  },
  {
    id: 2,
    type: 'income',
    title: '邀请奖励',
    amount: 10,
    time: '2023-12-08 15:20'
  },
  {
    id: 3,
    type: 'withdraw',
    title: '提现到微信',
    amount: 1000,
    time: '2023-12-07 09:00'
  },
  {
    id: 4,
    type: 'income',
    title: '订单收入',
    amount: 1200,
    time: '2023-12-07 22:15',
    orderNo: 'ORD202312070001',
    settlementStatus: 'pending_settlement',
    auditStatus: 'pending'
  },
  {
    id: 5,
    type: 'income',
    title: '订单收入',
    amount: 600,
    time: '2023-12-06 14:30',
    orderNo: 'ORD202312060001',
    settlementStatus: 'settled',
    auditStatus: 'approved',
    settledAt: '2023-12-06 15:00'
  },
  {
    id: 6,
    type: 'income',
    title: '邀请奖励',
    amount: 10,
    time: '2023-12-05 11:00'
  }
])

const getStatusClass = (status: string) => {
  const map: Record<string, string> = {
    // 提现状态
    PENDING: 'status-pending',
    APPROVED: 'status-success',
    REJECTED: 'status-error',
    COMPLETED: 'status-success',
    FAILED: 'status-error',
    // 收益状态
    UNPAID: 'status-pending',
    PAID: 'status-success',
    CANCELLED: 'status-error',
    // 兼容旧状态
    pending_settlement: 'status-pending',
    settled: 'status-success'
  }
  return map[status] || ''
}

const getStatusText = (status: string) => {
  const map: Record<string, string> = {
    // 提现状态
    PENDING: '待审核',
    APPROVED: '已通过',
    REJECTED: '已驳回',
    COMPLETED: '已打款',
    FAILED: '提现失败',
    // 收益状态
    UNPAID: '未发放',
    PAID: '已发放',
    CANCELLED: '已取消',
    // 兼容旧状态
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

const handleRecordClick = (record: TransactionRecord) => {
  if (record.orderNo) {
    uni.navigateTo({
      url: `/subPackages/profile/income-detail?id=${record.id}`
    })
  }
}

const currentRecords = computed(() => {
  // 提现记录tab显示真实数据
  if (activeTab.value === 'withdraw') {
    return withdrawRecords.value.map((record: WithdrawRecord) => ({
      id: record.withdrawId,
      type: 'withdraw' as const,
      title: `提现到${record.payTypeName || ''}`,
      amount: record.amount,
      time: dayjs(record.createTime).format('YYYY-MM-DD HH:mm'),
      orderNo: record.withdrawNo,
      status: record.status,
      statusText: record.statusName
    }))
  }

  // 收入记录tab显示真实数据
  if (activeTab.value === 'income') {
    return incomeRecords.value.map((record: IncomeRecord) => ({
      id: record.incomeId,
      type: 'income' as const,
      title: record.sourceTypeName || '收入',
      amount: record.amount,
      time: dayjs(record.createTime).format('YYYY-MM-DD HH:mm'),
      orderNo: record.sourceId,
      status: record.status,
      statusText: record.statusName
    }))
  }

  // 全部tab合并显示收益和提现记录
  const incomeList = incomeRecords.value.map((record: IncomeRecord) => ({
    id: record.incomeId,
    type: 'income' as const,
    title: record.sourceTypeName || '收入',
    amount: record.amount,
    time: dayjs(record.createTime).format('YYYY-MM-DD HH:mm'),
    orderNo: record.sourceId,
    status: record.status,
    statusText: record.statusName,
    sortTime: new Date(record.createTime).getTime()
  }))

  const withdrawList = withdrawRecords.value.map((record: WithdrawRecord) => ({
    id: record.withdrawId,
    type: 'withdraw' as const,
    title: `提现到${record.payTypeName || ''}`,
    amount: record.amount,
    time: dayjs(record.createTime).format('YYYY-MM-DD HH:mm'),
    orderNo: record.withdrawNo,
    status: record.status,
    statusText: record.statusName,
    sortTime: new Date(record.createTime).getTime()
  }))

  // 合并并按时间倒序排序
  return [...incomeList, ...withdrawList].sort((a, b) => b.sortTime - a.sortTime)
})

const handleNavigate = (url: string) => {
  uni.navigateTo({ url })
}

const handleWithdraw = () => {
  uni.navigateTo({
    url: '/subPackages/profile/withdraw'
  })
}
</script>

<style scoped lang="scss">
.wallet-page {
  min-height: 100vh;
  background: #f9f7f5;
}

.wallet-header {
  background: linear-gradient(135deg, #8b7d6b, #ff8c5a);
  padding: 64rpx 32rpx;
  color: white;
  text-align: center;
}

.balance-label {
  font-size: 28rpx;
  opacity: 0.9;
  margin-bottom: 16rpx;
  display: block;
}

.balance-amount {
  font-size: 96rpx;
  font-weight: bold;
  margin-bottom: 48rpx;
  display: block;
}

.btn {
  padding: 24rpx 48rpx;
  border-radius: 48rpx;
  font-size: 28rpx;
  font-weight: 500;
  border: none;
}

.btn-primary {
  background: white;
  color: #8b7d6b;
}

.btn-outline {
  background: white;
  color: #3a3630;
  border: 2rpx solid #3a3630;
}

.btn-large {
  padding: 28rpx 72rpx;
  font-size: 32rpx;
}

.container {
  padding: 32rpx;
}

.stats-cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 32rpx;
  margin-bottom: 48rpx;
}

.stat-card {
  background-color: white;
  border-radius: 16rpx;
  padding: 32rpx;
  text-align: center;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
}

.stat-value {
  font-size: 40rpx;
  font-weight: bold;
  color: #2c2c2c;
  margin-bottom: 16rpx;
  display: block;
}

.stat-label {
  font-size: 24rpx;
  color: #999;
  display: block;
}

.menu-section {
  background-color: white;
  border-radius: 24rpx;
  margin-bottom: 48rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 32rpx;
  transition: all 0.3s;

  &:active {
    background-color: #f5f5f5;
  }
}

.menu-icon {
  width: 40rpx;
  height: 40rpx;
  margin-right: 24rpx;
  background-color: #3a3630;
  display: inline-block;
  vertical-align: middle;
}

.menu-label {
  flex: 1;
  font-size: 28rpx;
  color: #2c2c2c;
}

.menu-arrow {
  color: #bbb;
  font-size: 28rpx;
}

.section-header {
  margin-bottom: 32rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #2c2c2c;
}

.tabs {
  display: flex;
  background: white;
  border-radius: 24rpx;
  padding: 8rpx;
  margin-bottom: 32rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
}

.tab-item {
  flex: 1;
  text-align: center;
  padding: 16rpx 0;
  border-radius: 16rpx;
  font-size: 26rpx;
  color: #999;
  transition: all 0.3s;

  &.active {
    background: #3a3630;
    color: white;
    font-weight: 500;
  }
}

.records-list {
  display: flex;
  flex-direction: column;
  gap: 24rpx;
  margin-top: 32rpx;
  margin-bottom: 48rpx;
}

.record-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 32rpx;
  background-color: white;
  border-radius: 24rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
  transition: all 0.3s;

  &:active {
    transform: scale(0.98);
    background-color: #f9f7f5;
  }
}

.record-info {
  flex: 1;
}

.record-title {
  font-size: 28rpx;
  color: #2c2c2c;
  font-weight: 500;
  margin-bottom: 8rpx;
  display: block;
}

.record-meta {
  display: flex;
  gap: 24rpx;
  margin-bottom: 8rpx;
}

.record-time {
  font-size: 24rpx;
  color: #bbb;
}

.record-order {
  font-size: 24rpx;
  color: #999;
}

.record-status {
  display: flex;
  gap: 16rpx;
}

.status-badge {
  font-size: 20rpx;
  padding: 4rpx 16rpx;
  border-radius: 8rpx;
  font-weight: 500;

  &.status-pending {
    background-color: #fff3e0;
    color: #f57c00;
  }

  &.status-success {
    background-color: #e8f5e9;
    color: #2e7d32;
  }

  &.status-error {
    background-color: #ffebee;
    color: #c62828;
  }
}

.record-amount {
  font-size: 36rpx;
  font-weight: bold;

  &.income {
    color: #07c160;
  }

  &.expense {
    color: #999;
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

.load-more {
  padding: 32rpx 0;
  text-align: center;
}

.load-more-text {
  font-size: 24rpx;
  color: #999;
}
</style>
