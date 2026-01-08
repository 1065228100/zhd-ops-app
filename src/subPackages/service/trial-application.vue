<template>
  <view class="page page-no-tabbar trial-page">
    <view class="container">
      <view class="info-card">
        <text class="card-title">什么是试菜试岗?</text>
        <text class="card-desc">
          试菜试岗是平台为提升厨师/服务员服务质量而设置的评估环节。通过试菜试岗,您可以:
        </text>
        <view class="benefit-list">
          <text class="benefit-item">✅ 提升个人等级分值(最高40分)</text>
          <text class="benefit-item">✅ 解锁更多优质订单</text>
          <text class="benefit-item">✅ 获得平台专业评价</text>
          <text class="benefit-item">✅ 增加客户信任度</text>
        </view>
      </view>

      <view class="form-card">
        <text class="card-title">申请信息</text>

        <view class="form-group">
          <text class="form-label">申请类型</text>
          <view class="radio-group">
            <label class="radio-item" @click="formData.type = 'trial-cooking'">
              <radio :checked="formData.type === 'trial-cooking'" color="#D4AF37" />
              <text>试菜(厨师)</text>
            </label>
            <label class="radio-item" @click="formData.type = 'trial-service'">
              <radio :checked="formData.type === 'trial-service'" color="#D4AF37" />
              <text>试岗(服务员)</text>
            </label>
          </view>
        </view>

        <view class="form-group">
          <text class="form-label">期望时间</text>
          <picker
            mode="date"
            :start="minDate"
            :value="formData.preferredDate"
            @change="onDateChange"
          >
            <view class="form-input picker-input">
              <text :class="formData.preferredDate ? '' : 'placeholder'">
                {{ formData.preferredDate || '请选择期望时间' }}
              </text>
            </view>
          </picker>
        </view>

        <view class="form-group" v-if="formData.type === 'trial-cooking'">
          <text class="form-label">拿手菜品</text>
          <input
            class="form-input"
            v-model="formData.specialtyDish"
            placeholder="请输入您最拿手的菜品"
          />
        </view>

        <view class="form-group">
          <text class="form-label">补充说明</text>
          <textarea
            class="form-textarea"
            v-model="formData.notes"
            placeholder="请说明您的优势、经验等(选填)"
            :maxlength="-1"
          />
        </view>
      </view>

      <view class="notice-card">
        <text class="notice-title">⚠️ 注意事项</text>
        <view class="notice-list">
          <text class="notice-item">试菜试岗为免费服务,平台不收取任何费用</text>
          <text class="notice-item">运营将在1个工作日内联系您确认时间地点</text>
          <text class="notice-item">请准时参加,无故缺席将影响信用评分</text>
          <text class="notice-item">评分结果将在试菜试岗后1个工作日内公布</text>
        </view>
      </view>
    </view>

    <view class="fixed-bottom">
      <button
        class="btn btn-primary btn-large btn-block"
        @click="handleSubmit"
        :disabled="!canSubmit || submitting"
        :loading="submitting"
      >
        {{ submitting ? '提交中...' : '提交申请' }}
      </button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { applyTrialExamination } from '@/api'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()

interface FormData {
  type: 'trial-cooking' | 'trial-service'
  preferredDate: string
  specialtyDish: string
  notes: string
}

const formData = ref<FormData>({
  type: 'trial-cooking',
  preferredDate: '',
  specialtyDish: '',
  notes: ''
})

const submitting = ref(false)

const minDate = computed(() => {
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  const year = tomorrow.getFullYear()
  const month = String(tomorrow.getMonth() + 1).padStart(2, '0')
  const day = String(tomorrow.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
})

const canSubmit = computed(() => {
  if (!formData.value.type || !formData.value.preferredDate) {
    return false
  }
  if (formData.value.type === 'trial-cooking' && !formData.value.specialtyDish) {
    return false
  }
  return true
})

const onDateChange = (e: any) => {
  formData.value.preferredDate = e.detail.value
}

const handleSubmit = async () => {
  if (!canSubmit.value || submitting.value) return

  submitting.value = true

  try {
    await applyTrialExamination({
      chefId: userStore.userInfo?.thirdUserId ? Number(userStore.userInfo.thirdUserId) : undefined,
      chefType: formData.value.type === 'trial-cooking' ? 'CHEF' : 'WAITER',
      contactPhone: userStore.userInfo?.phone,
      description: formData.value.notes || undefined,
      expectDate: formData.value.preferredDate,
      specialDish:
        formData.value.type === 'trial-cooking' ? formData.value.specialtyDish : undefined
    })

    uni.showToast({
      title: '申请已提交!运营将在1个工作日内联系您确认时间地点,请保持电话畅通。',
      icon: 'none',
      duration: 3000
    })

    setTimeout(() => {
      uni.navigateBack()
    }, 3000)
  } catch (error: any) {
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.trial-page {
  background-color: var(--bg-page);
}

.info-card,
.form-card,
.notice-card {
  background-color: var(--bg-card);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
  margin-bottom: var(--spacing-lg);
  box-shadow: var(--shadow-sm);
}

.card-title {
  font-size: var(--font-lg);
  font-weight: var(--font-semibold);
  color: var(--text-primary);
  margin-bottom: var(--spacing-md);
  display: block;
}

.card-desc {
  font-size: var(--font-base);
  color: var(--text-secondary);
  line-height: var(--line-height-relaxed);
  margin-bottom: var(--spacing-md);
  display: block;
}

.benefit-list {
  display: flex;
  flex-direction: column;
}

.benefit-item {
  font-size: var(--font-base);
  color: var(--text-primary);
  padding: var(--spacing-sm) 0;
  line-height: var(--line-height-relaxed);
}

.form-group {
  margin-bottom: var(--spacing-lg);
}

.form-label {
  display: block;
  font-size: var(--font-base);
  font-weight: var(--font-medium);
  color: var(--text-primary);
  margin-bottom: var(--spacing-sm);
}

.radio-group {
  display: flex;
  gap: var(--spacing-lg);
}

.radio-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.radio-item text {
  font-size: var(--font-base);
  color: var(--text-primary);
}

.picker-input {
  display: flex;
  align-items: center;
  min-height: 88rpx;
}

.picker-input .placeholder {
  color: #999;
}

.form-textarea {
  min-height: 200rpx;
  font-family: inherit;
}

.notice-title {
  font-size: var(--font-base);
  font-weight: var(--font-semibold);
  color: var(--warning-color);
  margin-bottom: var(--spacing-md);
  display: block;
}

.notice-list {
  display: flex;
  flex-direction: column;
}

.notice-item {
  font-size: var(--font-sm);
  color: var(--text-secondary);
  padding: var(--spacing-xs) 0;
  line-height: var(--line-height-relaxed);
  padding-left: var(--spacing-md);
  position: relative;
}

.notice-item::before {
  content: '•';
  position: absolute;
  left: 0;
  color: var(--warning-color);
}

.btn-block {
  margin: 0;
}

.fixed-bottom {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  padding: var(--spacing-lg);
  z-index: 10;
  background-color: var(--bg-card);
  box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.trial-page .container {
  padding-bottom: calc(120rpx + env(safe-area-inset-bottom));
}
</style>
