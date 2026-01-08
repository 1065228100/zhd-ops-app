<template>
  <view class="withdraw-page">
    <!-- 提现金额输入 -->
    <view class="amount-section">
      <view class="amount-header">
        <text class="amount-label">提现金额</text>
        <text class="balance-tip">可提现余额: {{ formatMoney(availableBalance) }}元</text>
      </view>
      <view class="amount-input-wrapper">
        <text class="currency">¥</text>
        <input
          v-model="withdrawAmount"
          type="digit"
          placeholder="请输入提现金额"
          class="amount-input"
          @input="handleAmountInput"
        />
      </view>
      <view class="amount-actions">
        <text class="withdraw-all" @click="withdrawAll">全部提现</text>
      </view>
    </view>

    <!-- 提现方式选择 -->
    <view class="method-section">
      <view class="section-title">选择银行卡</view>
      <view class="method-list">
        <!-- 银行卡列表 -->
        <view
          v-for="card in bankCards"
          :key="card.cardId"
          class="method-item"
          :class="{ active: selectedCardId === card.cardId }"
          @click="selectCard(card.cardId)"
        >
          <view class="method-info">
            <view class="method-icon bank-icon">
              <text class="i-carbon-wallet"></text>
            </view>
            <view class="method-detail">
              <text class="method-name">{{ card.bankName }}</text>
              <text class="card-number">{{ card.bankCardNoMask }}</text>
            </view>
          </view>
          <view v-if="selectedCardId === card.cardId" class="method-check">
            <text class="i-carbon-checkmark"></text>
          </view>
        </view>

        <!-- 无银行卡提示 -->
        <view v-if="bankCards.length === 0 && !cardsLoading" class="empty-cards">
          <text class="empty-text">暂无银行卡，请先添加</text>
        </view>

        <!-- 添加银行卡 -->
        <view class="method-item add-card" @click="handleAddCard">
          <view class="method-info">
            <view class="method-icon add-icon">
              <text class="i-carbon-add"></text>
            </view>
            <text class="method-name">添加银行卡</text>
          </view>
          <text class="arrow">›</text>
        </view>
      </view>
    </view>

    <!-- 提现说明 -->
    <view class="tips-section">
      <view class="section-title">提现说明</view>
      <view class="tips-list">
        <text class="tip-item">1. 提现申请提交后，预计1-3个工作日内到账</text>
        <text class="tip-item">2. 提现到账时间以银行处理时间为准</text>
      </view>
    </view>

    <!-- 提交按钮 -->
    <view class="action-bar">
      <button
        class="btn btn-primary btn-block btn-large"
        :disabled="!canSubmit || submitting"
        @click="showPasswordDialog"
      >
        {{ submitting ? '提交中...' : '确认提现' }}
      </button>
    </view>

    <!-- 密码输入弹窗 -->
    <view v-if="passwordDialogVisible" class="password-dialog-mask" @click="closePasswordDialog">
      <view class="password-dialog" @click.stop>
        <view class="dialog-header">
          <text class="dialog-title">请输入提现密码</text>
          <text class="dialog-close" @click="closePasswordDialog">×</text>
        </view>
        <view class="dialog-content">
          <view class="dialog-amount">
            <text class="amount-prefix">提现金额</text>
            <text class="amount-value">¥{{ withdrawAmount }}</text>
          </view>
          <view class="password-input-box">
            <input
              ref="passwordInputRef"
              v-model="withdrawPassword"
              :password="true"
              placeholder="请输入提现密码"
              class="dialog-password-input"
              maxlength="20"
              :focus="passwordInputFocus"
              @confirm="confirmWithdraw"
            />
          </view>
        </view>
        <view class="dialog-footer">
          <button class="dialog-btn dialog-btn-cancel" @click="closePasswordDialog">取消</button>
          <button
            class="dialog-btn dialog-btn-confirm"
            :disabled="!withdrawPassword || submitting"
            @click="confirmWithdraw"
          >
            {{ submitting ? '提交中...' : '确认' }}
          </button>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, nextTick } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { formatMoney } from '@/utils/format-helpers'
import { getBankCardList, createWithdraw, WithdrawPayType, type BankCardInfo } from '@/api/bank'
import { getUserStats } from '@/api/user'
import md5 from 'blueimp-md5'

// 可提现余额
const availableBalance = ref(0)

// 提现金额
const withdrawAmount = ref('')

// 选择的银行卡
const selectedCardId = ref<number | undefined>(undefined)

// 银行卡列表
const bankCards = ref<BankCardInfo[]>([])
const cardsLoading = ref(false)

// 提交状态
const submitting = ref(false)

// 密码弹窗相关
const passwordDialogVisible = ref(false)
const withdrawPassword = ref('')
const passwordInputFocus = ref(false)

// 是否可提交（不再需要密码验证，密码在弹窗中输入）
const canSubmit = computed(() => {
  const amount = parseFloat(withdrawAmount.value)
  if (isNaN(amount) || amount <= 0) return false
  if (amount > availableBalance.value) return false
  // 必须选择银行卡
  if (!selectedCardId.value) return false
  return true
})

/** 加载可提现余额 */
const loadBalance = async () => {
  try {
    const res = await getUserStats()
    availableBalance.value = res.data?.availableIncome || 0
  } catch (error) {
    console.error('加载余额失败:', error)
  }
}

/** 加载银行卡列表 */
const loadBankCards = async () => {
  cardsLoading.value = true
  try {
    const res = await getBankCardList()
    bankCards.value = res.data || []
  } catch (error) {
    console.error('加载银行卡列表失败:', error)
  } finally {
    cardsLoading.value = false
  }
}

/** 处理金额输入 - UniApp 最佳实践 */
const handleAmountInput = (e: any) => {
  let value: string = e.detail.value || ''

  // 1. 首位是小数点，自动补 0
  if (value.indexOf('.') === 0) {
    value = '0' + value
  }

  // 2. 使用正则匹配有效金额格式：整数部分 + 可选的小数点 + 最多两位小数
  const match = value.match(/^\d*(\.?\d{0,2})/)
  value = match ? match[0] : ''

  // 3. 处理前导零：如 007 → 7，但保留 0.xx
  if (value && !value.startsWith('0.') && value.length > 1) {
    // 去除整数部分多余的前导零
    const numVal = parseFloat(value)
    if (!isNaN(numVal)) {
      // 保留小数点和小数部分
      if (value.includes('.')) {
        const dotIndex = value.indexOf('.')
        const intPart = value.slice(0, dotIndex)
        const decPart = value.slice(dotIndex)
        value = String(parseInt(intPart, 10) || 0) + decPart
      } else {
        value = String(parseInt(value, 10) || 0)
      }
    }
  }

  // 4. 限制最大金额不超过可提现余额
  const numValue = parseFloat(value)
  if (!isNaN(numValue) && availableBalance.value > 0 && numValue > availableBalance.value) {
    value = availableBalance.value.toString()
  }

  // 5. 使用 nextTick 确保 UniApp 正确更新视图
  nextTick(() => {
    withdrawAmount.value = value
  })
}

/** 全部提现 */
const withdrawAll = () => {
  withdrawAmount.value = availableBalance.value.toString()
}

/** 选择银行卡 */
const selectCard = (cardId: number) => {
  selectedCardId.value = cardId
}

/** 添加银行卡 */
const handleAddCard = () => {
  uni.navigateTo({
    url: '/subPackages/profile/bank-card-add'
  })
}

/** 显示密码输入弹窗 */
const showPasswordDialog = () => {
  if (!canSubmit.value) return

  const amount = parseFloat(withdrawAmount.value)

  // 验证金额
  if (amount < 1) {
    uni.showToast({
      title: '提现金额不能少于1元',
      icon: 'none'
    })
    return
  }

  if (amount > availableBalance.value) {
    uni.showToast({
      title: '提现金额不能超过可提现余额',
      icon: 'none'
    })
    return
  }

  // 清空密码并显示弹窗
  withdrawPassword.value = ''
  passwordDialogVisible.value = true
  // 延迟聚焦，确保弹窗已渲染
  nextTick(() => {
    passwordInputFocus.value = true
  })
}

/** 关闭密码弹窗 */
const closePasswordDialog = () => {
  passwordDialogVisible.value = false
  passwordInputFocus.value = false
  // 安全：关闭时清空密码
  withdrawPassword.value = ''
}

/** 确认提现 */
const confirmWithdraw = async () => {
  if (!withdrawPassword.value) {
    uni.showToast({
      title: '请输入提现密码',
      icon: 'none'
    })
    return
  }

  if (submitting.value) return

  const amount = parseFloat(withdrawAmount.value)

  submitting.value = true
  try {
    // 对密码进行 MD5 加密
    const encryptedPassword = md5(withdrawPassword.value)

    await createWithdraw({
      amount,
      payType: WithdrawPayType.BANK,
      cardId: selectedCardId.value,
      password: encryptedPassword
    })

    // 安全：提交后立即清空密码
    withdrawPassword.value = ''
    passwordDialogVisible.value = false

    uni.showToast({
      title: '提现申请已提交',
      icon: 'success'
    })

    // 延迟返回
    setTimeout(() => {
      uni.navigateBack()
    }, 1500)
  } catch (error) {
    console.error('提现失败:', error)
    // 安全：失败时也清空密码，防止重试时密码泄露
    withdrawPassword.value = ''
  } finally {
    submitting.value = false
  }
}

onMounted(() => {
  loadBalance()
  loadBankCards()
})

// 页面显示时刷新银行卡列表（从添加页面返回时）
onShow(() => {
  loadBankCards()
})

// 监听银行卡添加事件
uni.$on('bankCardAdded', () => {
  loadBankCards()
})
</script>

<style scoped lang="scss">
.withdraw-page {
  min-height: 100vh;
  background-color: #f9f7f5;
  padding-bottom: 120rpx;
}

.amount-section {
  background-color: white;
  padding: 32rpx;
  margin-bottom: 24rpx;
}

.amount-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32rpx;
}

.amount-label {
  font-size: 28rpx;
  color: #2c2c2c;
  font-weight: 500;
}

.balance-tip {
  font-size: 24rpx;
  color: #999;
}

.amount-input-wrapper {
  display: flex;
  align-items: center;
  border-bottom: 2rpx solid #f0eeeb;
  padding-bottom: 16rpx;
}

.currency {
  font-size: 48rpx;
  font-weight: bold;
  color: #2c2c2c;
  margin-right: 16rpx;
}

.amount-input {
  flex: 1;
  color: #2c2c2c;
}

.amount-actions {
  margin-top: 24rpx;
  text-align: right;
}

.withdraw-all {
  font-size: 26rpx;
  color: #3a3630;
  text-decoration: underline;
}

.method-section {
  background-color: white;
  padding: 32rpx;
  margin-bottom: 24rpx;
}

.section-title {
  font-size: 28rpx;
  color: #2c2c2c;
  font-weight: 500;
  margin-bottom: 24rpx;
}

.method-list {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.method-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24rpx;
  border: 2rpx solid #f0eeeb;
  border-radius: 16rpx;
  transition: all 0.3s;

  &.active {
    border-color: #3a3630;
    background-color: rgba(58, 54, 48, 0.05);
  }

  &.add-card {
    border-style: dashed;
  }
}

.method-info {
  display: flex;
  align-items: center;
  gap: 24rpx;
}

.method-icon {
  width: 64rpx;
  height: 64rpx;
  border-radius: 12rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32rpx;
  color: white;

  &.bank-icon {
    background-color: #3a3630;
  }

  &.add-icon {
    background-color: #f0eeeb;
    color: #999;
  }
}

.method-detail {
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.method-name {
  font-size: 28rpx;
  color: #2c2c2c;
}

.card-number {
  font-size: 24rpx;
  color: #999;
}

.method-check {
  width: 40rpx;
  height: 40rpx;
  border-radius: 50%;
  background-color: #3a3630;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 24rpx;
}

.arrow {
  font-size: 32rpx;
  color: #999;
}

.empty-cards {
  padding: 48rpx;
  text-align: center;
}

.empty-cards .empty-text {
  font-size: 26rpx;
  color: #999;
}

.tips-section {
  background-color: white;
  padding: 32rpx;
  margin-bottom: 24rpx;
}

.tips-list {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.tip-item {
  font-size: 24rpx;
  color: #999;
  line-height: 1.6;
}

.action-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: white;
  box-shadow: 0 -4rpx 16rpx rgba(0, 0, 0, 0.06);
}

.btn {
  padding: 28rpx;
  border-radius: 48rpx;
  font-size: 28rpx;
  font-weight: 500;
  border: none;
}

.btn-primary {
  background: #3a3630;
  color: white;
}

.btn-block {
  width: 100%;
}

.btn-large {
  padding: 32rpx;
  font-size: 32rpx;
}

.btn[disabled] {
  opacity: 0.5;
}

/* 密码弹窗样式 */
.password-dialog-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
}

.password-dialog {
  width: 600rpx;
  background-color: white;
  border-radius: 24rpx;
  overflow: hidden;
}

.dialog-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 32rpx;
  border-bottom: 2rpx solid #f0eeeb;
}

.dialog-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #2c2c2c;
}

.dialog-close {
  font-size: 48rpx;
  color: #999;
  line-height: 1;
}

.dialog-content {
  padding: 32rpx;
}

.dialog-amount {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 32rpx;
  padding: 24rpx;
  background-color: #f9f7f5;
  border-radius: 12rpx;
}

.amount-prefix {
  font-size: 26rpx;
  color: #999;
}

.amount-value {
  font-size: 36rpx;
  font-weight: 600;
  color: #3a3630;
}

.password-input-box {
  border: 2rpx solid #f0eeeb;
  border-radius: 16rpx;
  padding: 24rpx;
}

.dialog-password-input {
  width: 100%;
  font-size: 28rpx;
  color: #2c2c2c;
}

.dialog-footer {
  display: flex;
  border-top: 2rpx solid #f0eeeb;
}

.dialog-btn {
  flex: 1;
  padding: 28rpx;
  font-size: 28rpx;
  font-weight: 500;
  border: none;
  border-radius: 0;
  background-color: white;

  &::after {
    border: none;
  }
}

.dialog-btn-cancel {
  color: #999;
  border-right: 2rpx solid #f0eeeb;
}

.dialog-btn-confirm {
  color: #3a3630;
  font-weight: 600;

  &[disabled] {
    color: #ccc;
  }
}
</style>
