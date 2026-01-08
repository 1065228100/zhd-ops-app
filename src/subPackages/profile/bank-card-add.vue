<template>
  <view class="bank-card-add-page">
    <view class="">
      <!-- 表单卡片 -->
      <view class="form-card">
        <view class="form-item" @click="showBankPicker">
          <text class="form-label">所属银行</text>
          <view class="form-picker">
            <text :class="{ placeholder: !formData.bankName }">
              {{ formData.bankName || '请选择所属银行' }}
            </text>
            <text class="picker-arrow">›</text>
          </view>
        </view>
        <view class="form-item" @click="showBranchPicker">
          <text class="form-label">开户支行</text>
          <view class="form-picker">
            <text :class="{ placeholder: !formData.branchName }">
              {{ formData.branchName || '请选择开户支行' }}
            </text>
            <text class="picker-arrow">›</text>
          </view>
        </view>
        <view class="form-item">
          <text class="form-label">银行卡号</text>
          <input class="form-input" v-model="formData.bankCardNo" type="number" placeholder="请输入银行卡号" />
        </view>
      </view>

      <!-- 操作按钮 -->
      <view class="action-bar">
        <button
          class="btn btn-primary btn-large btn-block"
          @click="handleSubmit"
          :disabled="!isValid || submitting"
        >
          {{ submitting ? '提交中...' : '确认添加' }}
        </button>
      </view>
    </view>

    <!-- 银行选择弹窗 -->
    <transition name="popup-fade">
      <view v-if="bankPopupVisible" class="popup-mask" @click="closeBankPopup">
        <transition name="popup-slide">
          <view v-if="bankPopupVisible" class="popup-wrapper" @click.stop>
            <view class="popup-content">
              <view class="popup-header">
                <text class="popup-title">选择银行</text>
                <text class="popup-close" @click="closeBankPopup">×</text>
              </view>
              <view class="popup-search">
                <input v-model="bankSearchKey" class="form-input" placeholder="搜索银行" />
              </view>
              <scroll-view class="popup-list" scroll-y>
                <view
                  v-for="bank in filteredBanks"
                  :key="bank.bankName"
                  class="popup-item"
                  @click="selectBank(bank)"
                >
                  <text>{{ bank.bankName }}</text>
                </view>
                <view v-if="filteredBanks.length === 0" class="popup-empty">
                  <text>{{ bankLoading ? '加载中...' : '暂无数据' }}</text>
                </view>
              </scroll-view>
            </view>
          </view>
        </transition>
      </view>
    </transition>

    <!-- 支行选择弹窗 -->
    <transition name="popup-fade">
      <view v-if="branchPopupVisible" class="popup-mask" @click="closeBranchPopup">
        <transition name="popup-slide">
          <view v-if="branchPopupVisible" class="popup-wrapper" @click.stop>
            <view class="popup-content">
              <view class="popup-header">
                <text class="popup-title">选择开户支行</text>
                <text class="popup-close" @click="closeBranchPopup">×</text>
              </view>
              <view class="popup-search">
                <input
                  v-model="branchSearchKey"
                  class="form-input"
                  placeholder="搜索支行"
                  @confirm="searchBranch"
                />
              </view>
              <scroll-view class="popup-list" scroll-y>
                <view
                  v-for="branch in filteredBranches"
                  :key="branch.branchCode"
                  class="popup-item"
                  @click="selectBranch(branch)"
                >
                  <text>{{ branch.branchName }}</text>
                </view>
                <view v-if="filteredBranches.length === 0" class="popup-empty">
                  <text>{{ branchLoading ? '加载中...' : '暂无数据' }}</text>
                </view>
              </scroll-view>
            </view>
          </view>
        </transition>
      </view>
    </transition>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  getBankList,
  getBankBranchList,
  bindBankCard,
  type BankInfo,
  type BankBranchInfo
} from '@/api/bank'

interface BankCardForm {
  bankName: string
  branchCode: string
  branchName: string
  bankCardNo: string
  branchLevel: number
}

const formData = ref<BankCardForm>({
  bankName: '',
  branchCode: '',
  branchName: '',
  bankCardNo: '',
  branchLevel: 0
})

const submitting = ref(false)

// 银行相关
const bankPopupVisible = ref(false)
const bankList = ref<BankInfo[]>([])
const bankSearchKey = ref('')
const bankLoading = ref(false)
const filteredBanks = computed(() => {
  if (!bankSearchKey.value) return bankList.value
  return bankList.value.filter((bank) => bank.bankName.includes(bankSearchKey.value))
})

// 支行相关
const branchPopupVisible = ref(false)
const branchList = ref<BankBranchInfo[]>([])
const branchSearchKey = ref('')
const branchLoading = ref(false)
const filteredBranches = computed(() => {
  if (!branchSearchKey.value) return branchList.value
  return branchList.value.filter((branch) => branch.branchName.includes(branchSearchKey.value))
})

const isValid = computed(() => {
  return (
    formData.value.bankName &&
    formData.value.branchCode &&
    formData.value.branchName &&
    formData.value.bankCardNo.length >= 16
  )
})

/** 加载银行列表 */
const loadBankList = async () => {
  bankLoading.value = true
  try {
    const res = await getBankList()
    bankList.value = res.data || []
  } catch (error) {
    console.error('加载银行列表失败:', error)
  } finally {
    bankLoading.value = false
  }
}

/** 加载支行列表 */
const loadBranchList = async () => {
  if (!formData.value.bankName || formData.value.branchLevel === 0) return
  branchLoading.value = true
  try {
    const res = await getBankBranchList({
      bankName: formData.value.bankName,
      branchLevel: formData.value.branchLevel,
      key: branchSearchKey.value || undefined
    })
    branchList.value = res.data || []
  } catch (error) {
    console.error('加载支行列表失败:', error)
  } finally {
    branchLoading.value = false
  }
}

/** 显示银行选择 */
const showBankPicker = async () => {
  if (bankList.value.length === 0) {
    await loadBankList()
  }
  bankPopupVisible.value = true
}

/** 关闭银行选择 */
const closeBankPopup = () => {
  bankPopupVisible.value = false
}

/** 选择银行 */
const selectBank = (bank: BankInfo) => {
  formData.value.bankName = bank.bankName
  formData.value.branchLevel = bank.branchLevel
  // 清空支行选择
  formData.value.branchCode = ''
  formData.value.branchName = ''
  branchList.value = []
  closeBankPopup()
}

/** 显示支行选择 */
const showBranchPicker = async () => {
  if (!formData.value.bankName) {
    uni.showToast({
      title: '请先选择所属银行',
      icon: 'none'
    })
    return
  }
  await loadBranchList()
  branchPopupVisible.value = true
}

/** 关闭支行选择 */
const closeBranchPopup = () => {
  branchPopupVisible.value = false
}

/** 选择支行 */
const selectBranch = (branch: BankBranchInfo) => {
  formData.value.branchCode = branch.branchCode
  formData.value.branchName = branch.branchName
  closeBranchPopup()
}

/** 搜索支行 */
const searchBranch = () => {
  loadBranchList()
}

/** 提交表单 */
const handleSubmit = async () => {
  if (!isValid.value || submitting.value) return

  // 验证银行卡号
  if (formData.value.bankCardNo.length < 16 || formData.value.bankCardNo.length > 19) {
    uni.showToast({
      title: '请输入正确的银行卡号',
      icon: 'none'
    })
    return
  }

  submitting.value = true
  try {
    await bindBankCard({
      bankCardNo: formData.value.bankCardNo,
      bankName: formData.value.bankName,
      branchCode: formData.value.branchCode,
      branchName: formData.value.branchName
    })

    uni.showToast({
      title: '添加成功',
      icon: 'success',
      duration: 2000
    })

    // 通知列表页刷新
    uni.$emit('bankCardAdded')

    setTimeout(() => {
      uni.navigateBack()
    }, 2000)
  } catch (error) {
    console.error('绑定银行卡失败:', error)
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped lang="scss">
.bank-card-add-page {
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

.form-card {
  background-color: white;
  border-radius: 24rpx;
  padding: 0 32rpx;
  margin-top: 32rpx;
}

.form-item {
  display: flex;
  align-items: center;
  padding: 32rpx 0;
  border-bottom: 2rpx solid #f0eeeb;
}

.form-item:last-child {
  border-bottom: none;
}

.form-label {
  width: 200rpx;
  font-size: 28rpx;
  color: #2c2c2c;
}

.form-input {
  flex: 1;
  font-size: 28rpx;
  color: #2c2c2c;
}

.action-bar {
  margin-top: 64rpx;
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

.btn-large {
  padding: 32rpx;
  font-size: 32rpx;
}

.btn-block {
  width: 100%;
}

.btn[disabled] {
  opacity: 0.5;
}

.form-picker {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 28rpx;
  color: #2c2c2c;
}

.form-picker .placeholder {
  color: #999;
}

.picker-arrow {
  color: #999;
  font-size: 32rpx;
}

.popup-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.4);
  z-index: 999;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
}

.popup-wrapper {
  width: 100%;
}

.popup-content {
  background-color: white;
  border-radius: 24rpx 24rpx 0 0;
  max-height: 70vh;
}

.popup-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 32rpx;
  border-bottom: 2rpx solid #f0eeeb;
}

.popup-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #2c2c2c;
}

.popup-close {
  font-size: 48rpx;
  color: #999;
  line-height: 1;
}

.popup-search {
  padding: 24rpx 32rpx;
  border-bottom: 2rpx solid #f0eeeb;
}

.search-input {
  background-color: #f5f5f5;
  border-radius: 16rpx;
  font-size: 28rpx;
}

.popup-list {
  height: 50vh;
}

.popup-item {
  padding: 32rpx;
  border-bottom: 2rpx solid #f0eeeb;
  font-size: 28rpx;
  color: #2c2c2c;
}

.popup-item:active {
  background-color: #f5f5f5;
}

.popup-empty {
  padding: 64rpx;
  text-align: center;
  color: #999;
  font-size: 28rpx;
}

/* 遮罩层淡入淡出动画 */
.popup-fade-enter-active,
.popup-fade-leave-active {
  transition: opacity 0.3s ease;
}

.popup-fade-enter-from,
.popup-fade-leave-to {
  opacity: 0;
}

/* 内容区域从底部滑入动画 */
.popup-slide-enter-active,
.popup-slide-leave-active {
  transition: transform 0.3s ease;
}

.popup-slide-enter-from,
.popup-slide-leave-to {
  transform: translateY(100%);
}
</style>
