<template>
  <view class="image-uploader">
    <view class="image-list">
      <view v-for="(image, index) in imageList" :key="index" class="image-item">
        <image :src="image" class="uploaded-image" mode="aspectFill" />
        <view class="image-mask" @click="handlePreview(index)">
          <text class="mask-text">预览</text>
        </view>
        <view class="image-remove" @click="handleRemove(index)">
          <text class="remove-icon">×</text>
        </view>
      </view>

      <view v-if="imageList.length < max" class="upload-btn" @click="handleChooseImage">
        <text class="upload-icon">📷</text>
        <text class="upload-text">上传图片</text>
        <text v-if="max > 1" class="upload-count">{{ imageList.length }}/{{ max }}</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { uploadPicture } from '@/utils/upload'

interface Props {
  modelValue: string[]
  max?: number
}

const props = withDefaults(defineProps<Props>(), {
  max: 1
})

const emit = defineEmits<{
  'update:modelValue': [value: string[]]
}>()

const imageList = ref<string[]>([...props.modelValue])
const uploading = ref(false)

// 同步外部变化
watch(
  () => props.modelValue,
  (newVal) => {
    imageList.value = [...newVal]
  }
)

// 选择图片
const handleChooseImage = () => {
  if (uploading.value) return

  const remainingCount = props.max - imageList.value.length

  uni.chooseImage({
    count: remainingCount,
    sizeType: ['compressed'],
    sourceType: ['album', 'camera'],
    success: async (res) => {
      const tempFilePaths = res.tempFilePaths
      uploading.value = true

      try {
        const uploadedUrls: string[] = []
        for (const filePath of tempFilePaths) {
          const result = await uploadPicture({ filePath, timeout: 120000 })
          if (result.data) {
            uploadedUrls.push(result.data)
          }
        }
        imageList.value = [...imageList.value, ...uploadedUrls]
        emit('update:modelValue', imageList.value)
      } catch (err: any) {
        console.error('上传图片失败:', err)
        // 针对超时错误给出更明确的提示
        const isTimeout = err?.errMsg?.includes('timeout') || err?.message?.includes('timeout')
        uni.showToast({
          title: isTimeout ? '上传超时，请检查网络后重试' : '上传图片失败',
          icon: 'none',
          duration: 2000
        })
      } finally {
        uploading.value = false
      }
    },
    fail: (err) => {
      console.error('选择图片失败:', err)
      // 用户取消选择不需要提示
      if (err?.errMsg?.includes('cancel')) return
      uni.showToast({
        title: '选择图片失败',
        icon: 'none'
      })
    }
  })
}

// 预览图片
const handlePreview = (index: number) => {
  uni.previewImage({
    urls: imageList.value,
    current: index
  })
}

// 删除图片
const handleRemove = (index: number) => {
  uni.showModal({
    title: '提示',
    content: '确定要删除这张图片吗?',
    success: (res) => {
      if (res.confirm) {
        imageList.value.splice(index, 1)
        emit('update:modelValue', imageList.value)
      }
    }
  })
}
</script>

<style scoped lang="scss">
.image-uploader {
  .image-list {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16rpx;
  }

  .image-item {
    position: relative;
    aspect-ratio: 1;
    border-radius: 16rpx;
    overflow: hidden;

    .uploaded-image {
      width: 100%;
      height: 100%;
    }

    .image-mask {
      position: absolute;
      inset: 0;
      background: rgba(0, 0, 0, 0.4);
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: opacity 0.3s;

      .mask-text {
        color: white;
        font-size: 24rpx;
      }
    }

    &:active .image-mask {
      opacity: 1;
    }

    .image-remove {
      position: absolute;
      top: 8rpx;
      right: 8rpx;
      width: 48rpx;
      height: 48rpx;
      border-radius: 50%;
      background: rgba(0, 0, 0, 0.6);
      display: flex;
      align-items: center;
      justify-content: center;

      .remove-icon {
        color: white;
        font-size: 32rpx;
        line-height: 1;
      }
    }
  }

  .upload-btn {
    aspect-ratio: 1;
    border: 2rpx dashed #e8e6e3;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: #f9f7f5;
    transition: all 0.3s;

    &:active {
      background: #f0eeeb;
      border-color: #d4b98c;
    }

    .upload-icon {
      font-size: 64rpx;
      margin-bottom: 8rpx;
    }

    .upload-text {
      font-size: 24rpx;
      color: #999;
      margin-bottom: 4rpx;
    }

    .upload-count {
      font-size: 20rpx;
      color: #bbb;
    }
  }
}
</style>
