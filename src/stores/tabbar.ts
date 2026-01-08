import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useTabbarStore = defineStore('tabbar', () => {
  // 当前选中的 tab 索引
  const selectedIndex = ref(0)

  // tab 配置
  const tabs = [
    { path: '/pages/home/workbench', label: '工作台', icon: 'i-carbon-home' },
    { path: '/pages/service/service-center', label: '掌灯私宴', icon: 'i-carbon-restaurant' },
    { path: '/pages/profile/personal-center', label: '我的', icon: 'i-carbon-user-avatar' }
  ]

  // 设置选中的 tab
  const setSelectedIndex = (index: number) => {
    selectedIndex.value = index
  }

  // 根据路径设置选中的 tab
  const setSelectedByPath = (path: string) => {
    const index = tabs.findIndex((tab) => tab.path === path)
    if (index !== -1) {
      selectedIndex.value = index
    }
  }

  return {
    selectedIndex,
    tabs,
    setSelectedIndex,
    setSelectedByPath
  }
})
