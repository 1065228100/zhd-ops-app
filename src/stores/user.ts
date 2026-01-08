import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { ChefResponse, UserAuthResponse } from '@/api/chef'
import { AccountStatus, ChefStatus, getCurrentUser } from '@/api/chef'

/**
 * 账号状态显示名称映射
 */
export const AccountStatusLabels: Record<string, string> = {
  [AccountStatus.INITIAL]: '初始状态',
  [AccountStatus.NORMAL]: '正常',
  [AccountStatus.SUSPENDED]: '暂停接单',
  [AccountStatus.BANNED]: '永久封禁'
}

/**
 * 厨师审核状态显示名称映射
 */
export const ChefStatusLabels: Record<string, string> = {
  [ChefStatus.PENDING_REVIEW]: '待审核',
  [ChefStatus.REVIEW_REJECTED]: '审核不通过',
  [ChefStatus.PENDING_ASSESSMENT]: '待考核',
  [ChefStatus.ASSESSMENT_PASSED]: '考核通过',
  [ChefStatus.ASSESSMENT_FAILED]: '考核不通过'
}

/**
 * 用户基础信息接口
 * 设计原则：
 * 1. 基础用户信息直接存储在 UserInfo 中
 * 2. 实名认证信息存储在 userAuth 对象中（需要持久化，用于认证流程）
 * 3. 厨师/服务员信息存储在 chef 对象中（需要持久化，避免重复请求）
 */
export interface UserInfo {
  // ========== 基础用户信息 ==========
  id: string
  phone: string
  nickName?: string
  avatar?: string
  openId?: string
  unionId?: string
  thirdUserId?: string
  inviteCode?: string
  isAdmin?: boolean

  // ========== 认证状态 ==========
  /** 后端返回的认证状态：0=未认证，1=已认证 */
  verified?: number
  /** 活体识别是否通过 */
  livePersonVerified?: boolean
  /** 实名认证是否通过（冗余字段，便于判断） */
  realNameVerified?: boolean

  // ========== OCR识别临时数据（认证流程中使用） ==========
  /** OCR业务ID，用于活体识别 */
  ocrBizId?: number
  /** 身份证正面临时URL */
  idCardFrontUrl?: string
  /** 身份证反面临时URL */
  idCardBackUrl?: string

  // ========== 注册状态 ==========
  /** 是否已完善资料（已注册为厨师/服务员） */
  profileCompleted?: boolean
  /** 人员类型：CHEF-厨师，WAITER-服务员（注册选择时存储） */
  chefType?: 'CHEF' | 'WAITER'

  // ========== 用户实名认证信息（需要持久化） ==========
  /**
   * 用户实名认证信息
   * - 来源：OCR识别 或 /mini/user/get 接口
   * - 用途：注册时填充身份信息
   * - 持久化：是，用户可能中途退出认证流程
   */
  userAuth?: UserAuthResponse

  // ========== 厨师/服务员信息（需要持久化） ==========
  /**
   * 厨师/服务员完整信息
   * - 来源：/mini/user/get 接口的 chef 字段
   * - 用途：展示用户的厨师/服务员信息
   * - 持久化：是，避免每次启动都请求接口
   * - 访问方式：userInfo.chef?.xxx
   */
  chef?: ChefResponse
}

export const useUserStore = defineStore(
  'user',
  () => {
    // 状态
    const userInfo = ref<UserInfo | null>(null)
    const token = ref<string>('')

    // 计算属性
    const isLoggedIn = computed(() => !!token.value)
    /** 用户角色：从 chefType 或 chef.chefType 获取 */
    const userRole = computed(() => userInfo.value?.chefType || userInfo.value?.chef?.chefType || '')
    /** 是否为厨师 */
    const isChef = computed(() => userRole.value === 'CHEF')
    /** 是否为服务员 */
    const isServer = computed(() => userRole.value === 'WAITER')
    /** 用户等级：从 chef.userLevel 获取 */
    const level = computed(() => userInfo.value?.chef?.userLevel || 'V1')
    /** 用户分值：从 chef.score 获取 */
    const levelScore = computed(() => userInfo.value?.chef?.score || 0)
    /** 实名认证状态：根据后端 verified 字段计算（1=已认证） */
    const isRealNameVerified = computed(() => userInfo.value?.verified === 1)
    /** 是否已注册为厨师/服务员 */
    const isRegistered = computed(() => !!userInfo.value?.chef?.chefId)

    // ========== 账号状态相关计算属性 ==========
    /** 账号状态：从 chef.accountStatus 获取 */
    const accountStatus = computed(() => userInfo.value?.chef?.accountStatus || '')
    /** 审核状态：从 chef.status 获取 */
    const chefStatus = computed(() => userInfo.value?.chef?.status || '')
    /** 账号状态显示文本 */
    const accountStatusText = computed(() => AccountStatusLabels[accountStatus.value] || '未知状态')
    /** 审核状态显示文本 */
    const chefStatusText = computed(() => ChefStatusLabels[chefStatus.value] || '未知状态')

    /** 是否可以接单（账号状态为正常 且 审核通过） */
    const canTakeOrders = computed(() => {
      const status = accountStatus.value
      const reviewStatus = chefStatus.value
      return status === AccountStatus.NORMAL && reviewStatus === ChefStatus.ASSESSMENT_PASSED
    })

    /** 是否账号正常（未被暂停或封禁） */
    const isAccountNormal = computed(() => accountStatus.value === AccountStatus.NORMAL)
    /** 是否账号暂停接单 */
    const isAccountSuspended = computed(() => accountStatus.value === AccountStatus.SUSPENDED)
    /** 是否账号被封禁 */
    const isAccountBanned = computed(() => accountStatus.value === AccountStatus.BANNED)

    /** 是否待审核 */
    const isPendingReview = computed(() => chefStatus.value === ChefStatus.PENDING_REVIEW)
    /** 是否审核通过 */
    const isReviewPassed = computed(() =>
      chefStatus.value === ChefStatus.PENDING_ASSESSMENT ||
      chefStatus.value === ChefStatus.ASSESSMENT_PASSED ||
      chefStatus.value === ChefStatus.ASSESSMENT_FAILED
    )
    /** 是否考核通过 */
    const isAssessmentPassed = computed(() => chefStatus.value === ChefStatus.ASSESSMENT_PASSED)

    /**
     * 获取不能接单的原因提示
     * @returns 提示文本，如果可以接单则返回空字符串
     */
    const getCannotTakeOrderReason = computed(() => {
      if (!isRegistered.value) {
        return '您还未完成入驻，请先完成入驻申请'
      }
      if (isAccountBanned.value) {
        return '您的账号已被封禁，无法接单'
      }
      if (isAccountSuspended.value) {
        return '您的账号已暂停接单，如有疑问请联系客服'
      }
      if (isPendingReview.value) {
        return '您的资料正在审核中，请耐心等待'
      }
      if (chefStatus.value === ChefStatus.REVIEW_REJECTED) {
        return '您的资料审核未通过，请修改后重新提交'
      }
      if (chefStatus.value === ChefStatus.PENDING_ASSESSMENT) {
        return '您正在等待考核，通过后即可接单'
      }
      if (chefStatus.value === ChefStatus.ASSESSMENT_FAILED) {
        return '您的考核未通过，请联系客服了解详情'
      }
      if (accountStatus.value === AccountStatus.INITIAL) {
        return '您的账号状态异常，请联系客服'
      }
      return ''
    })

    // 初始化用户状态
    function initUser() {
      try {
        const savedToken = uni.getStorageSync('token')
        const savedUserInfo = uni.getStorageSync('userInfo')

        if (savedToken) token.value = savedToken
        if (savedUserInfo) userInfo.value = savedUserInfo

        console.log('用户状态初始化完成', { isLoggedIn: isLoggedIn.value })
      } catch (error) {
        console.error('初始化用户状态失败:', error)
      }
    }

    // 登出
    function logout() {
      // 退出登录
      uni.showToast({
        title: '退出成功',
        icon: 'none'
      })
      // 跳转到工作台页面
      setTimeout(() => {
        uni.switchTab({
          url: '/pages/service/service-center'
        })
        userInfo.value = null
        token.value = ''
        uni.removeStorageSync('token')
        uni.removeStorageSync('userInfo')
      }, 1500)
    }

    // 清除用户信息（不跳转）
    function clearUserInfo() {
      userInfo.value = null
      token.value = ''
      uni.removeStorageSync('token')
      uni.removeStorageSync('userInfo')
    }

    // 更新用户信息（合并模式）
    function updateUserInfo(data: Partial<UserInfo>) {
      if (userInfo.value) {
        // 已有用户信息，合并更新
        userInfo.value = { ...userInfo.value, ...data }
      } else {
        // 没有用户信息，直接设置
        userInfo.value = data as UserInfo
      }
      // 同步到本地存储
      uni.setStorageSync('userInfo', userInfo.value)
    }

    /** 上次刷新用户信息的时间戳 */
    let lastRefreshTime = 0
    /** 刷新间隔时间（毫秒），默认 12 小时 */
    const REFRESH_INTERVAL = 12 * 60 * 60 * 1000

    /**
     * 刷新用户信息
     * 从服务端获取最新的用户信息并更新本地状态
     * @param force 是否强制刷新（忽略时间间隔限制）
     * @returns 是否刷新成功
     */
    async function refreshUserInfo(force = false): Promise<boolean> {
      if (!token.value) {
        console.log('未登录，跳过刷新用户信息')
        return false
      }

      const now = Date.now()
      // 检查是否在间隔时间内
      if (!force && now - lastRefreshTime < REFRESH_INTERVAL) {
        console.log('刷新间隔未到，跳过本次刷新', {
          elapsed: now - lastRefreshTime,
          interval: REFRESH_INTERVAL
        })
        return false
      }

      try {
        const res = await getCurrentUser()
        if (res.code === 0 && res.data) {
          const currentUser = res.data
          updateUserInfo({
            nickName: currentUser.nickName,
            avatar: currentUser.avatar,
            inviteCode: currentUser.inviteCode,
            isAdmin: currentUser.isAdmin,
            verified: currentUser.verified,
            realNameVerified: currentUser.verified === 1,
            userAuth: currentUser.userAuth,
            chef: currentUser.chef,
            chefType: currentUser.chef?.chefType as 'CHEF' | 'WAITER' | undefined,
            profileCompleted: !!currentUser.chef?.chefId
          })
          // 更新上次刷新时间
          lastRefreshTime = now
          console.log('用户信息刷新成功', { chefStatus: currentUser.chef?.status })
          return true
        }
        return false
      } catch (error) {
        console.error('刷新用户信息失败:', error)
        return false
      }
    }

    return {
      // 状态
      userInfo,
      token,

      // 计算属性
      isLoggedIn,
      userRole,
      isChef,
      isServer,
      level,
      levelScore,
      isRealNameVerified,
      isRegistered,

      // 账号状态相关
      accountStatus,
      chefStatus,
      accountStatusText,
      chefStatusText,
      canTakeOrders,
      isAccountNormal,
      isAccountSuspended,
      isAccountBanned,
      isPendingReview,
      isReviewPassed,
      isAssessmentPassed,
      getCannotTakeOrderReason,

      // 方法
      initUser,
      logout,
      clearUserInfo,
      updateUserInfo,
      refreshUserInfo
    }
  },
  {
    persist: {
      storage: {
        getItem: (key) => {
          try {
            return uni.getStorageSync(key)
          } catch (error) {
            return null
          }
        },
        setItem: (key, value) => {
          try {
            uni.setStorageSync(key, value)
          } catch (error) {
            console.error('存储失败:', error)
          }
        }
      }
    }
  }
)
