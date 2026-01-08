<template>
  <view class="webview-page">
    <web-view :src="url" @message="handleMessage" @error="handleError"></web-view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'

const url = ref('')

onLoad((options) => {
  if (options?.url) {
    url.value = decodeURIComponent(options.url)
    console.log('WebView URL:', url.value)
  }

  if (options?.title) {
    uni.setNavigationBarTitle({
      title: decodeURIComponent(options.title)
    })
  }
})

// 处理H5页面发送的消息
const handleMessage = (e: any) => {
  console.log('WebView message:', e.detail)
  const data = e.detail?.data

  if (data && Array.isArray(data) && data.length > 0) {
    // 获取最后一条消息
    const lastMessage = data[data.length - 1]
    console.log('Last message:', lastMessage)

    // 处理活体识别结果 - H5返回 { verifyToken, error, fail }
    if (lastMessage?.verifyToken) {
      uni.$emit('liveVerifyResult', {
        success: !lastMessage.fail && !lastMessage.error,
        token: lastMessage.verifyToken
      })

      // 返回上一页
      uni.navigateBack()
    } else if (lastMessage?.fail || lastMessage?.error) {
      // 验证失败
      uni.$emit('liveVerifyResult', {
        success: false,
        token: '',
        error: lastMessage.error
      })

      uni.showToast({
        title: '活体识别失败，请重试',
        icon: 'none'
      })
    }
  }
}

// 处理加载错误
const handleError = (e: any) => {
  console.error('WebView error:', e)
  uni.showToast({
    title: '页面加载失败',
    icon: 'none'
  })
}
</script>

<style scoped lang="scss">
.webview-page {
  width: 100%;
  height: 100vh;
}
</style>
