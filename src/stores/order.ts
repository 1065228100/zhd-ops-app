import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Order, OrderStatus } from '@/types/order'

export const useOrderStore = defineStore('order', () => {
  const orders = ref<Order[]>([])
  const loading = ref(false)

  // Mock 数据
  const mockOrders: Order[] = [
    {
      id: 'ORD202512100001',
      banquetType: '家庭聚餐',
      date: '2025-12-15',
      time: '12:00',
      location: '北京市朝阳区望京SOHO T3座1008室',
      guests: 8,
      dishCount: 12,
      fee: 800,
      serverFee: 300,
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400',
      status: 'pending',
      type: 'chef',
      chefRequired: 1,
      serverRequired: 1,
      chefSkills: ['川菜', '粤菜', '刀工精湛'],
      serverSkills: ['摆台', '上菜', '礼仪'],
      menu: ['宫保鸡丁', '鱼香肉丝', '麻婆豆腐', '水煮鱼', '回锅肉', '糖醋里脊'],
      requirements: '口味偏辣，有一位客人不吃香菜',
      ingredients: '食材已备好，厨师到场即可烹饪',
      contact: {
        name: '张先生',
        phone: '13800138000'
      }
    },
    {
      id: 'ORD202512100002',
      banquetType: '商务宴请',
      date: '2025-12-16',
      time: '18:30',
      location: '北京市海淀区中关村大街1号',
      guests: 12,
      dishCount: 16,
      fee: 1500,
      serverFee: 400,
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400',
      status: 'accepted',
      type: 'server',
      chefRequired: 2,
      serverRequired: 2,
      chefSkills: ['淮扬菜', '粤菜'],
      serverSkills: ['西式摆台', '倒酒服务', '商务礼仪'],
      menu: ['清蒸鲈鱼', '东坡肉', '狮子头', '蟹粉豆腐'],
      requirements: '高端商务宴请，服务需专业正式',
      contact: {
        name: '李女士',
        phone: '13900139000'
      }
    },
    {
      id: 'ORD202512100003',
      banquetType: '生日宴',
      date: '2025-12-14',
      time: '17:00',
      location: '北京市东城区东直门外大街48号',
      guests: 20,
      dishCount: 20,
      fee: 2000,
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400',
      status: 'in_progress',
      type: 'chef',
      chefRequired: 2,
      serverRequired: 3,
      chefSkills: ['川菜', '湘菜', '冷菜拼盘'],
      menu: ['剁椒鱼头', '辣子鸡', '毛血旺', '口水鸡'],
      requirements: '有小孩，需准备一些不辣的菜品',
      contact: {
        name: '王先生',
        phone: '13700137000'
      }
    },
    {
      id: 'ORD202512090001',
      banquetType: '家庭聚会',
      date: '2025-12-09',
      time: '12:00',
      location: '北京市西城区金融街购物中心',
      guests: 10,
      dishCount: 14,
      fee: 1200,
      status: 'pending_settlement',
      type: 'chef',
      auditStatus: 'pending',
      contact: {
        name: '赵女士',
        phone: '13600136000'
      }
    },
    {
      id: 'ORD202512080001',
      banquetType: '婚宴',
      date: '2025-12-08',
      time: '11:30',
      location: '北京市丰台区万达广场',
      guests: 50,
      dishCount: 30,
      fee: 5000,
      status: 'settled',
      type: 'chef',
      auditStatus: 'approved',
      settledAt: '2025-12-09 10:30:00',
      contact: {
        name: '刘先生',
        phone: '13500135000'
      },
      rating: {
        stars: 5,
        comment: '厨师手艺非常棒，客人都很满意！'
      }
    }
  ]

  // 按状态筛选订单
  const pendingOrders = computed(() =>
    orders.value.filter((order) => order.status === 'pending')
  )

  const acceptedOrders = computed(() =>
    orders.value.filter((order) => order.status === 'accepted' || order.status === 'in_progress')
  )

  const completedOrders = computed(() =>
    orders.value.filter((order) => order.status === 'completed')
  )

  const pendingSettlementOrders = computed(() =>
    orders.value.filter((order) => order.status === 'pending_settlement')
  )

  const settledOrders = computed(() =>
    orders.value.filter((order) => order.status === 'settled')
  )

  // 加载订单列表
  const loadOrders = async () => {
    loading.value = true
    try {
      // TODO: 调用真实API
      await new Promise((resolve) => setTimeout(resolve, 500))
      orders.value = [...mockOrders]
    } catch (error) {
      console.error('加载订单失败:', error)
    } finally {
      loading.value = false
    }
  }

  // 根据ID获取订单
  const getOrderById = async (id: string): Promise<Order | null> => {
    try {
      // TODO: 调用真实API
      await new Promise((resolve) => setTimeout(resolve, 300))
      const order = orders.value.find((o) => o.id === id)
      return order || mockOrders.find((o) => o.id === id) || null
    } catch (error) {
      console.error('获取订单详情失败:', error)
      return null
    }
  }

  // 接单
  const acceptOrder = async (orderId: string) => {
    try {
      // TODO: 调用真实API
      await new Promise((resolve) => setTimeout(resolve, 500))
      const order = orders.value.find((o) => o.id === orderId)
      if (order) {
        order.status = 'accepted'
      }
      return true
    } catch (error) {
      console.error('接单失败:', error)
      throw error
    }
  }

  // 开始服务
  const startOrder = async (orderId: string) => {
    try {
      // TODO: 调用真实API
      await new Promise((resolve) => setTimeout(resolve, 500))
      const order = orders.value.find((o) => o.id === orderId)
      if (order) {
        order.status = 'in_progress'
      }
      return true
    } catch (error) {
      console.error('开始服务失败:', error)
      throw error
    }
  }

  // 完成服务
  const completeOrder = async (orderId: string) => {
    try {
      // TODO: 调用真实API
      await new Promise((resolve) => setTimeout(resolve, 500))
      const order = orders.value.find((o) => o.id === orderId)
      if (order) {
        order.status = 'pending_settlement'
        order.auditStatus = 'pending'
      }
      return true
    } catch (error) {
      console.error('完成服务失败:', error)
      throw error
    }
  }

  // 取消订单
  const cancelOrder = async (orderId: string, reason: string) => {
    try {
      // TODO: 调用真实API
      await new Promise((resolve) => setTimeout(resolve, 500))
      const order = orders.value.find((o) => o.id === orderId)
      if (order) {
        order.status = 'cancelled'
      }
      return true
    } catch (error) {
      console.error('取消订单失败:', error)
      throw error
    }
  }

  // 自动审核结算（模拟）
  const autoAuditSettlement = async (orderId: string) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000))
      const order = orders.value.find((o) => o.id === orderId)
      if (order) {
        order.status = 'settled'
        order.auditStatus = 'approved'
        order.settledAt = new Date().toISOString()
      }
      return true
    } catch (error) {
      console.error('审核失败:', error)
      throw error
    }
  }

  return {
    orders,
    loading,
    pendingOrders,
    acceptedOrders,
    completedOrders,
    pendingSettlementOrders,
    settledOrders,
    loadOrders,
    getOrderById,
    acceptOrder,
    startOrder,
    completeOrder,
    cancelOrder,
    autoAuditSettlement
  }
})
