import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export type InvitationStatus = 'pending' | 'approved' | 'rejected'

export interface Invitation {
  id: string
  inviteeName: string
  inviteePhone: string
  inviteeRole: 'chef' | 'server'
  status: InvitationStatus
  rewardAmount: number
  isPaid: boolean
  createdAt: string
  approvedAt?: string
  rejectedAt?: string
  rejectReason?: string
  rating?: {
    stars: number
    comment: string
  }
}

export interface InvitationStats {
  totalCount: number
  pendingCount: number
  approvedCount: number
  rejectedCount: number
  totalReward: number
  paidReward: number
}

export const useInvitationStore = defineStore('invitation', () => {
  const invitations = ref<Invitation[]>([])
  const inviteCode = ref('ZD2023')

  // 统计信息
  const stats = computed<InvitationStats>(() => {
    const totalCount = invitations.value.length
    const pendingCount = invitations.value.filter((inv) => inv.status === 'pending').length
    const approvedCount = invitations.value.filter((inv) => inv.status === 'approved').length
    const rejectedCount = invitations.value.filter((inv) => inv.status === 'rejected').length
    const totalReward = invitations.value
      .filter((inv) => inv.status === 'approved')
      .reduce((sum, inv) => sum + inv.rewardAmount, 0)
    const paidReward = invitations.value
      .filter((inv) => inv.status === 'approved' && inv.isPaid)
      .reduce((sum, inv) => sum + inv.rewardAmount, 0)

    return {
      totalCount,
      pendingCount,
      approvedCount,
      rejectedCount,
      totalReward,
      paidReward
    }
  })

  // 待审核邀请
  const pendingInvitations = computed(() => {
    return invitations.value.filter((inv) => inv.status === 'pending')
  })

  // 已通过邀请
  const approvedInvitations = computed(() => {
    return invitations.value.filter((inv) => inv.status === 'approved')
  })

  // 已驳回邀请
  const rejectedInvitations = computed(() => {
    return invitations.value.filter((inv) => inv.status === 'rejected')
  })

  // 加载邀请列表
  const loadInvitations = async () => {
    // Mock 数据
    invitations.value = [
      {
        id: '1',
        inviteeName: '张师傅',
        inviteePhone: '138****5678',
        inviteeRole: 'chef',
        status: 'approved',
        rewardAmount: 10,
        isPaid: true,
        createdAt: '2023-12-01 10:30',
        approvedAt: '2023-12-02 15:20'
      },
      {
        id: '2',
        inviteeName: '李美女',
        inviteePhone: '139****1234',
        inviteeRole: 'server',
        status: 'approved',
        rewardAmount: 10,
        isPaid: true,
        createdAt: '2023-12-03 14:15',
        approvedAt: '2023-12-04 09:30'
      },
      {
        id: '3',
        inviteeName: '王师傅',
        inviteePhone: '136****8888',
        inviteeRole: 'chef',
        status: 'pending',
        rewardAmount: 10,
        isPaid: false,
        createdAt: '2023-12-08 16:45'
      },
      {
        id: '4',
        inviteeName: '赵小姐',
        inviteePhone: '137****9999',
        inviteeRole: 'server',
        status: 'pending',
        rewardAmount: 10,
        isPaid: false,
        createdAt: '2023-12-09 11:20'
      },
      {
        id: '5',
        inviteeName: '刘师傅',
        inviteePhone: '135****6666',
        inviteeRole: 'chef',
        status: 'rejected',
        rewardAmount: 10,
        isPaid: false,
        createdAt: '2023-11-25 09:00',
        rejectedAt: '2023-11-26 14:30',
        rejectReason: '资料不完整'
      }
    ]
  }

  // 生成邀请码
  const generateInviteCode = async () => {
    // Mock 生成邀请码
    const randomCode = 'ZD' + Math.random().toString(36).substring(2, 8).toUpperCase()
    inviteCode.value = randomCode
    return randomCode
  }

  // 根据ID获取邀请记录
  const getInvitationById = (id: string) => {
    return invitations.value.find((inv) => inv.id === id)
  }

  // 累计邀请人数
  const totalInviteCount = computed(() => {
    return invitations.value.filter((inv) => inv.status === 'approved').length
  })

  // 累计奖励金额
  const totalEarned = computed(() => {
    return invitations.value
      .filter((inv) => inv.status === 'approved' && inv.isPaid)
      .reduce((sum, inv) => sum + inv.rewardAmount, 0)
  })

  // 获取邀请链接
  const getInviteLink = () => {
    return `https://zhd.example.com/invite/${inviteCode.value}`
  }

  // 评价被邀请人
  const rateInvitee = (invitationId: string, stars: number, comment: string) => {
    const invitation = invitations.value.find((inv) => inv.id === invitationId)
    if (invitation) {
      invitation.rating = { stars, comment }
    }
  }

  return {
    invitations,
    inviteCode,
    stats,
    pendingInvitations,
    approvedInvitations,
    rejectedInvitations,
    totalInviteCount,
    totalEarned,
    loadInvitations,
    generateInviteCode,
    getInvitationById,
    getInviteLink,
    rateInvitee
  }
})
