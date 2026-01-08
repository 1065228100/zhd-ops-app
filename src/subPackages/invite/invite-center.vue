<template>
  <view class="invite-center-page">
    <!-- 邀请头部 -->
    <view class="invite-header">
      <view class="invite-reward">
        <view class="reward-icon i-carbon-gift"></view>
        <view class="reward-info">
          <text class="reward-title">邀请好友,共享收益</text>
          <text class="reward-desc">每成功邀请1人,奖励¥10</text>
        </view>
      </view>

      <view class="invite-stats">
        <view class="stat-box">
          <text class="stat-number">{{ totalInviteCount }}</text>
          <text class="stat-label">累计邀请</text>
        </view>
        <view class="stat-box">
          <text class="stat-number">¥{{ totalEarned }}</text>
          <text class="stat-label">累计奖励</text>
        </view>
      </view>
    </view>

    <view class="container">
      <!-- 邀请类型选择 -->
      <view class="card">
        <text class="card-title">邀请类型</text>
        <view class="invite-type-selector">
          <view
            class="type-option"
            :class="{ active: inviteType === 'chef' }"
            @click="inviteType = 'chef'"
          >
            <view class="type-icon i-mdi-chef-hat"></view>
            <text class="type-label">邀请厨师</text>
          </view>
          <view
            class="type-option"
            :class="{ active: inviteType === 'server' }"
            @click="inviteType = 'server'"
          >
            <view class="type-icon i-mdi-room-service"></view>
            <text class="type-label">邀请服务员</text>
          </view>
        </view>
      </view>

      <!-- 邀请码卡片 -->
      <view class="card">
        <text class="card-title">我的邀请码</text>
        <view class="invite-code-box">
          <text class="invite-code">{{ inviteCode }}</text>
          <button class="btn btn-primary btn-small" @click="handleCopy">复制邀请码</button>
        </view>
        <view class="invite-tip">
          <text class="tip-text">好友打开「掌灯私宴」小程序，注册时填写邀请码即可绑定</text>
        </view>
        <button class="btn btn-outline btn-block mt-md" @click="handleShare">分享给好友</button>
      </view>

      <!-- 邀请记录 -->
      <view class="section-header">
        <text class="section-title">邀请记录</text>
        <text class="section-count">共{{ filteredInvitations.length }}人</text>
      </view>

      <view v-if="filteredInvitations.length > 0" class="invite-list">
        <view
          v-for="invitation in filteredInvitations"
          :key="invitation.invitationId"
          class="invite-item"
        >
          <view class="invite-item-header">
            <view class="invitee-info">
              <text class="invitee-name">{{ invitation.chefName || '未知' }}</text>
              <text class="invitee-phone">{{ invitation.contactPhone || '' }}</text>
            </view>
            <text class="status-badge" :class="getStatusClass(invitation.chefStatus)">
              {{ invitation.chefStatusName || getStatusText(invitation.chefStatus) }}
            </text>
          </view>

          <view class="invite-item-body">
            <view class="invite-detail">
              <text class="detail-label">加入时间</text>
              <text class="detail-value">{{ invitation.createTime }}</text>
            </view>
            <view class="invite-detail">
              <text class="detail-label">奖励金额</text>
              <text class="detail-value reward-amount">¥{{ invitation.amount || 0 }}</text>
            </view>
            <view class="invite-detail">
              <text class="detail-label">奖励状态</text>
              <text
                class="detail-value"
                :class="invitation.incomeStatus === 'PAID' ? 'text-success' : 'text-warning'"
              >
                {{
                  invitation.incomeStatusName ||
                  (invitation.incomeStatus === 'PAID' ? '已发放' : '待发放')
                }}
              </text>
            </view>
          </view>

          <view
            v-if="invitation.chefStatus === 'ASSESSMENT_PASSED' && !invitation.inviteRecordReview"
            class="invite-item-footer"
          >
            <button class="btn btn-text" @click="handleRate(invitation)">评价被邀请人</button>
          </view>

          <view v-if="invitation.inviteRecordReview" class="invite-rating">
            <view class="star-rating">
              <text
                v-for="i in 5"
                :key="i"
                class="star"
                :class="{ filled: i <= (invitation.inviteRecordReview.overallScore || 0) }"
              >
                ★
              </text>
            </view>
            <text class="rating-comment">{{ invitation.inviteRecordReview.comment }}</text>
          </view>
        </view>
      </view>

      <view v-else class="empty">
        <view class="empty-icon i-carbon-user-multiple"></view>
        <text class="empty-text">暂无邀请记录</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { onPullDownRefresh } from '@dcloudio/uni-app'
import {
  getInvitePage,
  createInviteReview,
  type InviteRecordItem,
  type InvitePageParams
} from '@/api/invite'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()

const inviteType = ref<'chef' | 'server'>('chef')
const inviteCode = ref('')
const loading = ref(false)

// 邀请统计数据
const totalInviteCount = ref(0)
const totalEarned = ref(0)

// 邀请记录列表
const invitations = ref<InviteRecordItem[]>([])

// 分页参数
const pageParams = ref<InvitePageParams>({
  pageNo: 1,
  pageSize: 20
})

// 根据邀请类型筛选记录
const filteredInvitations = computed(() => {
  return invitations.value
})

const getStatusClass = (status?: string) => {
  const map: Record<string, string> = {
    PENDING_REVIEW: 'status-pending',
    ASSESSMENT_PASSED: 'status-success',
    ASSESSMENT_REJECTED: 'status-error',
    REVIEW_REJECTED: 'status-error',
    PENDING_ASSESSMENT: 'status-pending',
    ASSESSMENT_FAILED: 'status-error'
  }
  return map[status || ''] || ''
}

const getStatusText = (status?: string) => {
  const map: Record<string, string> = {
    PENDING_REVIEW: '待审核',
    REVIEW_REJECTED: '审核不通过',
    PENDING_ASSESSMENT: '待考核',
    ASSESSMENT_PASSED: '考核通过',
    ASSESSMENT_FAILED: '考核不通过',
    ASSESSMENT_REJECTED: '已拒绝'
  }
  return map[status || ''] || status || ''
}

// 加载邀请列表
const loadInvitations = async () => {
  loading.value = true
  try {
    const res = await getInvitePage(pageParams.value)
    invitations.value = res.data.result || []
    totalInviteCount.value = res.data.total || 0
    // 计算累计奖励
    totalEarned.value = invitations.value.reduce((sum: number, item: InviteRecordItem) => {
      if (item.incomeStatus === 'PAID') {
        return sum + (item.amount || 0)
      }
      return sum
    }, 0)
  } catch (error) {
    console.error('加载邀请列表失败:', error)
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  // 从用户信息获取邀请码
  inviteCode.value = userStore.userInfo?.inviteCode || ''
  await loadInvitations()
})

// 下拉刷新
onPullDownRefresh(async () => {
  pageParams.value.pageNo = 1
  await loadInvitations()
  uni.stopPullDownRefresh()
})

const handleCopy = () => {
  uni.setClipboardData({
    data: inviteCode.value,
    success: () => {
      uni.showToast({
        title: '邀请码已复制到剪贴板',
        icon: 'success'
      })
    },
    fail: () => {
      uni.showToast({
        title: '复制失败,请手动复制',
        icon: 'none'
      })
    }
  })
}

const handleShare = () => {
  uni.navigateTo({
    url: '/subPackages/invite/invite-share'
  })
}

const handleRate = (invitation: InviteRecordItem) => {
  uni.showModal({
    title: '评价被邀请人',
    editable: true,
    placeholderText: '请输入评分(1-5)和评价内容,用逗号分隔',
    success: async (res) => {
      if (res.confirm && res.content) {
        const parts = res.content.split(',')
        const score = parseFloat(parts[0])
        const comment = parts[1] || ''
        if (score >= 1 && score <= 5) {
          try {
            await createInviteReview({
              invitationId: invitation.invitationId,
              overallScore: score,
              comment
            })
            uni.showToast({
              title: '评价成功',
              icon: 'success'
            })
            // 刷新列表
            await loadInvitations()
          } catch (error) {
            console.error('评价失败:', error)
            uni.showToast({
              title: '评价失败',
              icon: 'none'
            })
          }
        } else {
          uni.showToast({
            title: '评分必须在1-5之间',
            icon: 'none'
          })
        }
      }
    }
  })
}
</script>

<style scoped lang="scss">
.invite-center-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #8b7d6b 0%, #f9f7f5 480rpx);
}

.navbar {
  position: sticky;
  top: 0;
  left: 0;
  right: 0;
  background-color: transparent;
  z-index: 100;
}

.navbar-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 88rpx;
  padding: 0 32rpx;
}

.navbar-title {
  font-size: 32rpx;
  font-weight: 600;
  color: white;
  flex: 1;
  text-align: center;
}

.invite-header {
  padding: 64rpx 32rpx;
  color: white;
}

.invite-reward {
  display: flex;
  align-items: center;
  gap: 32rpx;
  margin-bottom: 64rpx;
}

.reward-icon {
  width: 96rpx;
  height: 96rpx;
  background-color: white;
}

.reward-info {
  flex: 1;
}

.reward-title {
  font-size: 36rpx;
  font-weight: 600;
  margin-bottom: 8rpx;
  display: block;
}

.reward-desc {
  font-size: 28rpx;
  opacity: 0.9;
  display: block;
}

.invite-stats {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 32rpx;
}

.stat-box {
  background-color: white;
  border-radius: 16rpx;
  padding: 32rpx;
  text-align: center;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.1);
}

.stat-number {
  font-size: 48rpx;
  font-weight: bold;
  margin-bottom: 8rpx;
  color: #2c2c2c;
  display: block;
}

.stat-label {
  font-size: 24rpx;
  color: #999;
  display: block;
}

.container {
  padding: 32rpx;
}

.card {
  background-color: white;
  border-radius: 24rpx;
  padding: 32rpx;
  margin-bottom: 32rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
}

.card-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #2c2c2c;
  margin-bottom: 24rpx;
  display: block;
}

.invite-type-selector {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24rpx;
}

.type-option {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16rpx;
  padding: 32rpx;
  border: 4rpx solid #f0eeeb;
  border-radius: 16rpx;
  background-color: white;
  transition: all 0.3s;
}

.type-option.active {
  border-color: #8b7d6b;
  background-color: #fff3e6;
}

.type-icon {
  width: 64rpx;
  height: 64rpx;
  background-color: #8b7d6b;
}

.type-label {
  font-size: 28rpx;
  font-weight: 500;
  color: #2c2c2c;
}

.type-option.active .type-label {
  color: #8b7d6b;
}

.invite-code-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32rpx;
  padding: 32rpx;
  background-color: #f9f7f5;
  border-radius: 16rpx;
  margin-bottom: 24rpx;
}

.invite-code {
  font-size: 40rpx;
  font-weight: bold;
  color: #3a3630;
  letter-spacing: 4rpx;
}

.btn {
  border-radius: 48rpx;
  font-weight: 500;
  border: none;
}

.btn-primary {
  background: #3a3630;
  color: white;
  font-size: 24rpx;
  padding: 16rpx 32rpx;
}

.btn-small {
  font-size: 24rpx;
  padding: 16rpx 32rpx;
}

.btn-outline {
  background: white;
  color: #3a3630;
  border: 2rpx solid #3a3630;
  font-size: 28rpx;
  padding: 24rpx;
}

.btn-block {
  width: 100%;
}

.btn-text {
  background: none;
  color: #8b7d6b;
  font-size: 24rpx;
  padding: 0;
}

.mt-md {
  margin-top: 24rpx;
}

.invite-tip {
  text-align: center;
  margin-bottom: 24rpx;
}

.tip-text {
  font-size: 24rpx;
  color: #999;
  line-height: 1.6;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 64rpx 0 32rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #2c2c2c;
}

.section-count {
  font-size: 24rpx;
  color: #bbb;
}

.invite-list {
  display: flex;
  flex-direction: column;
  gap: 32rpx;
  margin-bottom: 64rpx;
}

.invite-item {
  background-color: white;
  border-radius: 16rpx;
  padding: 32rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
}

.invite-item-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32rpx;
}

.invitee-name {
  font-size: 32rpx;
  font-weight: 600;
  color: #2c2c2c;
  margin-bottom: 8rpx;
  display: block;
}

.invitee-phone {
  font-size: 24rpx;
  color: #bbb;
  display: block;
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

.invite-item-body {
  display: flex;
  flex-direction: column;
  gap: 24rpx;
  padding: 24rpx 0;
  border-top: 2rpx solid #f0eeeb;
  border-bottom: 2rpx solid #f0eeeb;
}

.invite-detail {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.detail-label {
  font-size: 24rpx;
  color: #999;
}

.detail-value {
  font-size: 28rpx;
  color: #2c2c2c;
}

.reward-amount {
  font-weight: bold;
  color: #8b7d6b;
}

.text-success {
  color: #738b70;
}

.text-warning {
  color: #f57c00;
}

.invite-item-footer {
  margin-top: 24rpx;
  text-align: right;
}

.invite-rating {
  margin-top: 24rpx;
  padding-top: 24rpx;
  border-top: 2rpx solid #f0eeeb;
}

.star-rating {
  display: flex;
  gap: 8rpx;
  margin-bottom: 16rpx;
}

.star {
  font-size: 32rpx;
  color: #ddd;
}

.star.filled {
  color: #ffd700;
}

.rating-comment {
  font-size: 24rpx;
  color: #999;
  display: block;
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
</style>
