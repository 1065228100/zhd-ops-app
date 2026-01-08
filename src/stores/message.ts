import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import {
  getMessagePage,
  markMessageRead as markMessageReadApi,
  markAllMessageRead,
  deleteMessages as deleteMessagesApi,
  MessageType,
  type MessagePageParams,
  type MessageItem
} from '@/api/message'

export interface Message {
  id: number
  type: string
  category: string
  title: string
  content: string
  time: string
  read: boolean
  isRead: number
  actionUrl?: string
  actionText?: string
  messageType: string
  messageSubType: string
  uri: string
}

export interface MessageCategory {
  key: string
  label: string
  icon: string
  messageType?: MessageType
}

export const useMessageStore = defineStore('message', () => {
  const messages = ref<Message[]>([])
  const total = ref(0)
  const loading = ref(false)
  const pageNo = ref(1)
  const pageSize = ref(20)

  // 消息分类（映射到 API 的 MessageType）
  const categories = ref<MessageCategory[]>([
    { key: 'all', label: '全部', icon: '📬' },
    { key: 'audit', label: '审核', icon: '✅', messageType: MessageType.APPROVE },
    { key: 'trial', label: '试菜', icon: '🍽️', messageType: MessageType.EXAMINE },
    { key: 'order', label: '订单', icon: '📋', messageType: MessageType.ORDER },
    { key: 'reward', label: '奖励', icon: '💰', messageType: MessageType.REWARD },
    { key: 'invitation', label: '邀请', icon: '👥', messageType: MessageType.INVITATION },
    { key: 'system', label: '系统', icon: '🔔', messageType: MessageType.SYSTEM }
  ])

  // 未读消息数
  const unreadCount = computed(() => {
    return messages.value.filter((msg) => !msg.read).length
  })

  // 消息类型映射到分类 key
  const messageTypeToCategoryKey = (messageType: string): string => {
    const typeMap: Record<string, string> = {
      APPROVE: 'audit',
      EXAMINE: 'trial',
      ORDER: 'order',
      REWARD: 'reward',
      INVITATION: 'invitation',
      SYSTEM: 'system'
    }
    return typeMap[messageType] || 'system'
  }

  // 分类 key 映射到消息类型
  const categoryKeyToMessageType = (key: string): MessageType | undefined => {
    const category = categories.value.find((c) => c.key === key)
    return category?.messageType
  }

  // 将 API 返回的消息项转换为本地消息格式
  const transformMessageItem = (item: MessageItem): Message => {
    return {
      id: item.id,
      type: messageTypeToCategoryKey(item.messageType),
      category: messageTypeToCategoryKey(item.messageType),
      title: item.title,
      content: item.content,
      time: item.createTime,
      read: item.isRead === 1,
      isRead: item.isRead,
      messageType: item.messageType,
      messageSubType: item.messageSubType,
      uri: item.uri,
      actionUrl: item.uri || undefined,
      actionText: item.uri ? '查看详情' : undefined
    }
  }

  // 按分类筛选消息
  const getMessagesByCategory = (category: string) => {
    if (category === 'all') {
      return messages.value
    }
    return messages.value.filter((msg) => msg.category === category)
  }

  // 获取分类未读数
  const getUnreadCountByCategory = (category: string) => {
    if (category === 'all') {
      return unreadCount.value
    }
    return messages.value.filter((msg) => msg.category === category && !msg.read).length
  }

  // 按类型筛选消息（兼容旧方法）
  const getMessagesByType = (type: string | 'all') => {
    if (type === 'all') {
      return messages.value
    }
    return messages.value.filter((msg) => msg.type === type)
  }

  // 加载消息列表
  const loadMessages = async (params?: MessagePageParams, append = false) => {
    loading.value = true
    try {
      const res = await getMessagePage({
        pageNo: pageNo.value,
        pageSize: pageSize.value,
        ...params
      })
      const list = res.data.result.map(transformMessageItem)
      if (append) {
        messages.value = [...messages.value, ...list]
      } else {
        messages.value = list
      }
      total.value = res.data.total
    } catch (error) {
      console.error('加载消息失败:', error)
    } finally {
      loading.value = false
    }
  }

  // 按分类加载消息
  const loadMessagesByCategory = async (categoryKey: string, append = false) => {
    const messageType = categoryKeyToMessageType(categoryKey)
    await loadMessages(
      messageType ? { messageType } : undefined,
      append
    )
  }

  // 加载更多
  const loadMore = async (categoryKey?: string) => {
    pageNo.value++
    const messageType = categoryKey ? categoryKeyToMessageType(categoryKey) : undefined
    await loadMessages(messageType ? { messageType } : undefined, true)
  }

  // 刷新列表
  const refresh = async (categoryKey?: string) => {
    pageNo.value = 1
    await loadMessagesByCategory(categoryKey || 'all', false)
  }

  // 标记消息为已读
  const markAsRead = async (messageId: number | string) => {
    try {
      await markMessageReadApi(messageId)
      const message = messages.value.find((msg) => msg.id === Number(messageId))
      if (message) {
        message.read = true
        message.isRead = 1
      }
    } catch (error) {
      console.error('标记已读失败:', error)
    }
  }

  // 标记所有消息为已读（可按类型）
  const markAllAsRead = async (categoryKey?: string) => {
    try {
      const messageType = categoryKey ? categoryKeyToMessageType(categoryKey) : undefined
      await markAllMessageRead(messageType)
      // 更新本地状态
      const messagesToUpdate = categoryKey
        ? messages.value.filter((msg) => msg.category === categoryKey)
        : messages.value
      messagesToUpdate.forEach((msg) => {
        msg.read = true
        msg.isRead = 1
      })
    } catch (error) {
      console.error('一键已读失败:', error)
    }
  }

  // 删除消息
  const deleteMessage = async (messageId: number | string) => {
    try {
      await deleteMessagesApi([Number(messageId)])
      const index = messages.value.findIndex((msg) => msg.id === Number(messageId))
      if (index !== -1) {
        messages.value.splice(index, 1)
      }
    } catch (error) {
      console.error('删除消息失败:', error)
    }
  }

  // 批量删除消息
  const deleteMessages = async (messageIds: (number | string)[]) => {
    try {
      const ids = messageIds.map((id) => Number(id))
      await deleteMessagesApi(ids)
      messages.value = messages.value.filter((msg) => !ids.includes(msg.id))
    } catch (error) {
      console.error('批量删除失败:', error)
    }
  }

  // 根据ID获取消息
  const getMessageById = (id: number | string) => {
    return messages.value.find((msg) => msg.id === Number(id))
  }

  return {
    messages,
    categories,
    unreadCount,
    total,
    loading,
    pageNo,
    pageSize,
    getMessagesByCategory,
    getUnreadCountByCategory,
    getMessagesByType,
    loadMessages,
    loadMessagesByCategory,
    loadMore,
    refresh,
    markAsRead,
    markAllAsRead,
    deleteMessage,
    deleteMessages,
    getMessageById
  }
})
