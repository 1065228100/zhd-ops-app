<template>
  <view class="bank-card-list-page">
    <view class="container">
      <!-- 空状态 -->
      <view v-if="!loading && cards.length === 0" class="empty-state">
        <text class="empty-icon">💳</text>
        <text class="empty-text">暂无银行卡</text>
      </view>

      <!-- 银行卡列表 -->
      <view v-else class="card-list">
        <view
          v-for="card in cards"
          :key="card.cardId"
          class="bank-card"
          :class="getBankClass(card.bankName)"
        >
          <view class="card-info">
            <text class="bank-name">{{ card.bankName }}</text>
            <text class="card-type">储蓄卡</text>
            <text class="card-number">{{ card.bankCardNoMask }}</text>
          </view>
          <button class="delete-btn" @click="handleDelete(card)">删除</button>
        </view>
      </view>
      <button class="btn btn-primary" @click="handleAdd">添加银行卡</button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getBankCardList, unbindBankCard, type BankCardInfo } from '@/api/bank'

const cards = ref<BankCardInfo[]>([])
const loading = ref(false)

/** 加载银行卡列表 */
const loadCards = async () => {
  loading.value = true
  try {
    const res = await getBankCardList()
    cards.value = res.data || []
  } catch (error) {
    console.error('加载银行卡列表失败:', error)
  } finally {
    loading.value = false
  }
}

const handleAdd = () => {
  uni.navigateTo({
    url: '/subPackages/profile/bank-card-add'
  })
}

const getBankClass = (bankName: string) => {
  // 根据银行名称返回对应的样式类
  if (bankName.includes('工商')) return 'bank-icbc'
  if (bankName.includes('建设')) return 'bank-ccb'
  if (bankName.includes('招商')) return 'bank-cmb'
  if (bankName.includes('农业')) return 'bank-abc'
  return 'bank-default'
}

const handleDelete = (card: BankCardInfo) => {
  uni.showModal({
    title: '确认删除',
    content: `确定要删除${card.bankCardNoMask}的银行卡吗？`,
    success: async (res) => {
      if (res.confirm) {
        try {
          await unbindBankCard(card.cardId)
          uni.showToast({
            title: '删除成功',
            icon: 'success'
          })
          // 重新加载列表
          loadCards()
        } catch (error) {
          console.error('删除银行卡失败:', error)
        }
      }
    }
  })
}

onMounted(() => {
  loadCards()
})

// 页面显示时刷新列表（从添加页面返回时）
uni.$on('bankCardAdded', () => {
  loadCards()
})
</script>

<style scoped lang="scss">
.bank-card-list-page {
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

.navbar-action {
  color: #3a3630;
  font-size: 28rpx;
  cursor: pointer;
}

.container {
  padding: 32rpx;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding-top: 200rpx;
}

.empty-icon {
  font-size: 128rpx;
  margin-bottom: 32rpx;
  opacity: 0.5;
}

.empty-text {
  color: #999;
  margin-bottom: 48rpx;
  font-size: 28rpx;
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
  padding: 28rpx 64rpx;
}

.card-list {
  display: flex;
  flex-direction: column;
  gap: 32rpx;
  padding: 32rpx 0;
}

.bank-card {
  position: relative;
  border-radius: 24rpx;
  padding: 48rpx;
  color: white;
  overflow: hidden;
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.1);
}

.bank-icbc {
  background: linear-gradient(135deg, #c7000b, #e60012);
}

.bank-ccb {
  background: linear-gradient(135deg, #093687, #0052b3);
}

.bank-cmb {
  background: linear-gradient(135deg, #b81c22, #d52b2b);
}

.bank-abc {
  background: linear-gradient(135deg, #009174, #00a885);
}

.bank-default {
  background: linear-gradient(135deg, #667eea, #764ba2);
}

.card-info {
  position: relative;
  z-index: 1;
}

.bank-name {
  font-size: 32rpx;
  font-weight: bold;
  margin-bottom: 8rpx;
  display: block;
}

.card-type {
  font-size: 24rpx;
  opacity: 0.8;
  margin-bottom: 48rpx;
  display: block;
}

.card-number {
  font-size: 40rpx;
  font-family: monospace;
  letter-spacing: 4rpx;
  display: block;
}

.delete-btn {
  position: absolute;
  top: 24rpx;
  right: 24rpx;
  background: rgba(0, 0, 0, 0.2);
  border: none;
  color: white;
  padding: 8rpx 24rpx;
  border-radius: 48rpx;
  font-size: 22rpx;
  z-index: 2;
}
</style>
