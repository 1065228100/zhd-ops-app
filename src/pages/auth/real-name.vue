<template>
  <view class="real-name-page page">
    <!-- 步骤指示器 -->
    <view class="auth-steps">
      <view class="step" :class="{ active: step >= 1, completed: step > 1 }">
        <view class="step-number">1</view>
        <text class="step-label">身份信息</text>
      </view>
      <view class="step-line" :class="{ active: step > 1 }"></view>
      <view class="step" :class="{ active: step >= 2, completed: step > 2 }">
        <view class="step-number">2</view>
        <text class="step-label">活体识别</text>
      </view>
      <view class="step-line" :class="{ active: step > 2 }"></view>
      <view class="step" :class="{ active: step >= 3 }">
        <view class="step-number">3</view>
        <text class="step-label">完善资料</text>
      </view>
    </view>

    <!-- 步骤1: 身份信息 - OCR识别 -->
    <view v-if="step === 1" class="form-container">
      <view class="form-group">
        <text class="label required">身份证照片</text>
        <view class="id-card-upload">
          <view class="upload-box" @click="chooseIdCardImage('front')">
            <image
              v-if="formData.idCardFront"
              :src="formData.idCardFront"
              class="uploaded-image"
              mode="aspectFill"
            />
            <view v-else class="upload-placeholder">
              <text class="upload-icon">📷</text>
              <text class="upload-text">身份证正面</text>
              <text class="upload-hint">(人像面)</text>
            </view>
            <view v-if="uploading === 'front'" class="upload-loading">
              <text>上传中...</text>
            </view>
          </view>

          <view class="upload-box" @click="chooseIdCardImage('back')">
            <image
              v-if="formData.idCardBack"
              :src="formData.idCardBack"
              class="uploaded-image"
              mode="aspectFill"
            />
            <view v-else class="upload-placeholder">
              <text class="upload-icon">📷</text>
              <text class="upload-text">身份证反面</text>
              <text class="upload-hint">(国徽面)</text>
            </view>
            <view v-if="uploading === 'back'" class="upload-loading">
              <text>上传中...</text>
            </view>
          </view>
        </view>
        <text class="hint">请确保身份证信息清晰可见，上传后将自动识别</text>
      </view>

      <!-- OCR识别结果 - 可编辑 -->
      <view v-if="ocrResult" class="ocr-result card">
        <view class="result-title">
          <text>识别结果</text>
          <text class="result-hint">如有误可手动修改</text>
        </view>

        <view class="form-group">
          <text class="label required">姓名</text>
          <input
            v-model="formData.name"
            class="input"
            placeholder="请输入真实姓名"
            :adjust-position="true"
          />
        </view>

        <view class="form-group">
          <text class="label required">身份证号</text>
          <input
            v-model="formData.idCard"
            class="input"
            placeholder="请输入身份证号"
            maxlength="18"
            :adjust-position="true"
          />
        </view>

        <view class="form-group">
          <text class="label required">性别</text>
          <view class="gender-select">
            <view
              class="gender-option"
              :class="{ active: formData.gender === 'MALE' }"
              @click="formData.gender = 'MALE'"
            >
              男
            </view>
            <view
              class="gender-option"
              :class="{ active: formData.gender === 'FEMALE' }"
              @click="formData.gender = 'FEMALE'"
            >
              女
            </view>
          </view>
        </view>

        <view class="form-group">
          <text class="label required">出生日期</text>
          <picker mode="date" :value="formData.birthday" @change="handleBirthdayChange">
            <view class="picker-input">
              <text :class="{ placeholder: !formData.birthday }">
                {{ formData.birthday || '请选择出生日期' }}
              </text>
              <text class="arrow">›</text>
            </view>
          </picker>
        </view>
      </view>

      <button
        class="btn-primary w-full mt-lg"
        :class="{ disabled: !canSubmitStep1 }"
        :disabled="!canSubmitStep1"
        :loading="ocrLoading"
        @click="handleOcrSubmit"
      >
        {{ ocrResult ? '下一步' : '开始识别' }}
      </button>
    </view>

    <!-- 步骤2: 活体识别 -->
    <view v-else-if="step === 2" class="live-container">
      <view class="live-card card">
        <view class="live-icon">🔐</view>
        <view class="live-title">人脸活体识别</view>
        <view class="live-desc">
          为保障您的账户安全，需要进行人脸活体识别验证，请确保本人操作。
        </view>
        <view class="live-tips">
          <view class="tip-item">
            <text class="tip-icon">💡</text>
            <text class="tip-text">请保持光线充足</text>
          </view>
          <view class="tip-item">
            <text class="tip-icon">💡</text>
            <text class="tip-text">请正对摄像头</text>
          </view>
          <view class="tip-item">
            <text class="tip-icon">💡</text>
            <text class="tip-text">请勿佩戴帽子、墨镜</text>
          </view>
        </view>
      </view>

      <view class="button-group">
        <button class="btn-outline" @click="step = 1">返回修改</button>
        <button class="btn-primary" :loading="liveLoading" @click="handleLiveVerify">
          开始识别
        </button>
      </view>
    </view>

    <!-- 步骤3: 验证成功 -->
    <view v-else-if="step === 3" class="result-container">
      <view class="result-icon success">✓</view>
      <text class="result-title">身份验证成功</text>
      <text class="result-desc">您的身份信息已验证通过，请继续完善个人资料</text>
      <button class="btn-primary w-full mt-lg" @click="handleComplete">完善资料</button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onUnmounted } from 'vue'
import { onLoad, onUnload } from '@dcloudio/uni-app'
import { useUserStore } from '@/stores/user'
import { uploadPicture } from '@/utils/upload'
import { idCardOcr, livePersonAudit, type IdCardOcrResponse } from '@/api'
import dayjs from 'dayjs'

const userStore = useUserStore()

const step = ref(1)
const uploading = ref<'front' | 'back' | ''>('')
const ocrLoading = ref(false)
const liveLoading = ref(false)

// 表单数据
const formData = ref({
  idCardFront: '',
  idCardBack: '',
  // 可编辑字段
  name: '',
  idCard: '',
  gender: '',
  birthday: ''
})

// OCR识别结果（原始识别数据）
const ocrResult = ref<IdCardOcrResponse | null>(null)

// 活体识别H5地址（从环境变量获取）
const liveVerifyBaseUrl =
  import.meta.env.VITE_LIVE_VERIFY_URL || 'https://drsp-wechat.imyxg.com/#/miniProgram'

onLoad(() => {
  // 如果已有OCR数据，恢复（优先从 userAuth 获取）
  if (userStore.userInfo?.ocrBizId) {
    const userAuth = userStore.userInfo.userAuth
    ocrResult.value = {
      bizId: userStore.userInfo.ocrBizId,
      name: userAuth?.name || '',
      number: userAuth?.idCardNo || '',
      gender: userAuth?.gender || '',
      birthday: userAuth?.birthday || '',
      status: 1
    }
    formData.value.idCardFront = userStore.userInfo.idCardFrontUrl || userAuth?.idCardFrontUrl || ''
    formData.value.idCardBack = userStore.userInfo.idCardBackUrl || userAuth?.idCardBackUrl || ''
    // 恢复可编辑字段
    formData.value.name = userAuth?.name || ''
    formData.value.idCard = userAuth?.idCardNo || ''
    formData.value.gender = userAuth?.gender || ''
    formData.value.birthday = userAuth?.birthday
      ? dayjs(Number(userAuth.birthday)).format('YYYY-MM-DD')
      : ''
  }
})

// 是否可以提交步骤1
const canSubmitStep1 = computed(() => {
  if (!formData.value.idCardFront || !formData.value.idCardBack) {
    return false
  }
  // 如果已识别，需要验证必填字段
  if (ocrResult.value) {
    return (
      formData.value.name.trim().length >= 2 &&
      formData.value.idCard.length === 18 &&
      formData.value.gender &&
      formData.value.birthday
    )
  }
  return true
})

// 处理出生日期选择
const handleBirthdayChange = (e: any) => {
  formData.value.birthday = e.detail.value
}

// 选择身份证图片
const chooseIdCardImage = (type: 'front' | 'back') => {
  if (uploading.value) return

  uni.chooseImage({
    count: 1,
    sizeType: ['compressed'],
    sourceType: ['album', 'camera'],
    success: async (res) => {
      const tempFilePath = res.tempFilePaths[0]
      uploading.value = type
      try {
        const result = await uploadPicture({ filePath: tempFilePath, timeout: 120000 })
        if (result.data) {
          if (type === 'front') {
            formData.value.idCardFront = result.data
          } else {
            formData.value.idCardBack = result.data
          }
          // 清除之前的OCR结果
          ocrResult.value = null
        }
      } catch (err: any) {
        console.error('上传图片失败:', err)
        const isTimeout = err?.errMsg?.includes('timeout') || err?.message?.includes('timeout')
        uni.showToast({
          title: isTimeout ? '上传超时，请检查网络后重试' : '上传图片失败',
          icon: 'none',
          duration: 2000
        })
      } finally {
        uploading.value = ''
      }
    },
    fail: (err: any) => {
      if (err?.errMsg?.includes('cancel')) return
      console.error('选择图片失败:', err)
    }
  })
}

// OCR识别提交
const handleOcrSubmit = async () => {
  if (!canSubmitStep1.value) return

  // 如果已有识别结果且数据完整，保存用户编辑的数据后进入下一步
  if (ocrResult.value && ocrResult.value.status === 1) {
    // 将用户编辑的日期转换为时间戳字符串（与接口返回格式一致）
    const birthdayTimestamp = formData.value.birthday
      ? String(dayjs(formData.value.birthday).valueOf())
      : ''

    // 保存用户可能修改过的数据到 userStore
    userStore.updateUserInfo({
      ocrBizId: ocrResult.value.bizId,
      idCardFrontUrl: formData.value.idCardFront,
      idCardBackUrl: formData.value.idCardBack,
      // 实名认证信息统一存储到 userAuth
      userAuth: {
        name: formData.value.name,
        idCardNo: formData.value.idCard,
        gender: formData.value.gender,
        birthday: birthdayTimestamp,
        idCardFrontUrl: formData.value.idCardFront,
        idCardBackUrl: formData.value.idCardBack
      }
    })
    step.value = 2
    return
  }

  ocrLoading.value = true
  uni.showLoading({ title: '识别中...', mask: true })

  try {
    const res = await idCardOcr({
      frontPicture: formData.value.idCardFront,
      backPicture: formData.value.idCardBack
    })

    // 用户已认证（code: 40000044），直接跳转到完善资料页面
    if ((res as any).code === 40000044) {
      userStore.updateUserInfo({
        livePersonVerified: true,
        realNameVerified: true
      })

      uni.showToast({
        title: '您已完成认证',
        icon: 'success'
      })

      setTimeout(() => {
        uni.navigateTo({
          url: '/pages/auth/profile-form'
        })
      }, 1500)
      return
    }

    if (res.data && res.data.status === 1) {
      ocrResult.value = res.data

      // 填充可编辑字段（用户可以修改）
      formData.value.name = res.data.name || ''
      formData.value.idCard = res.data.number || ''
      formData.value.gender = res.data.gender || ''
      formData.value.birthday = res.data.birthday
        ? dayjs(+res.data.birthday).format('YYYY-MM-DD')
        : ''

      // 保存到 userStore（实名认证信息统一存储到 userAuth）
      userStore.updateUserInfo({
        ocrBizId: res.data.bizId,
        idCardFrontUrl: formData.value.idCardFront,
        idCardBackUrl: formData.value.idCardBack,
        // 实名认证信息存储到 userAuth
        userAuth: {
          name: res.data.name,
          idCardNo: res.data.number,
          gender: res.data.gender,
          birthday: res.data.birthday,
          idCardFrontUrl: formData.value.idCardFront,
          idCardBackUrl: formData.value.idCardBack
        }
      })

      uni.showToast({
        title: '识别成功',
        icon: 'success'
      })
    } else {
      uni.showToast({
        title: res.data?.msg || '识别失败，请重新上传清晰照片',
        icon: 'none',
        duration: 3000
      })
    }
  } catch (error: any) {
    console.error('OCR识别失败:', error)
    // 检查是否是"用户已认证"的错误
    if (error?.code === 40000044 || error?.msg?.includes('已认证')) {
      userStore.updateUserInfo({
        livePersonVerified: true,
        realNameVerified: true
      })

      uni.showToast({
        title: '您已完成认证',
        icon: 'success'
      })

      setTimeout(() => {
        uni.navigateTo({
          url: '/pages/auth/profile-form'
        })
      }, 1500)
      return
    }
    uni.showToast({
      title: error.message || 'OCR识别失败，请重试',
      icon: 'none'
    })
  } finally {
    ocrLoading.value = false
    uni.hideLoading()
  }
}

// 活体识别 - 直接跳转到H5页面
const handleLiveVerify = () => {
  if (!ocrResult.value?.bizId) {
    uni.showToast({
      title: '请先完成身份证识别',
      icon: 'none'
    })
    return
  }

  // 直接跳转到H5页面进行活体识别
  const liveUrl = `${liveVerifyBaseUrl}?bizId=${ocrResult.value.bizId}`
  navigateToLiveVerify(liveUrl)
}

// 跳转到活体识别H5页面
const navigateToLiveVerify = (url: string) => {
  // 使用 webview 打开活体识别H5
  const encodedUrl = encodeURIComponent(url)
  uni.navigateTo({
    url: `/pages/webview/webview?url=${encodedUrl}&title=活体识别`
  })
}

// 监听活体识别结果（从H5页面返回）
const handleLiveVerifyResult = async (result: { success: boolean; token?: string }) => {
  if (result.success && result.token && ocrResult.value?.bizId) {
    // 用token调用活体识别验证接口
    uni.showLoading({ title: '验证中...', mask: true })

    try {
      const res = await livePersonAudit({
        bizId: ocrResult.value.bizId,
        token: result.token
      })

      // 已认证用户（code: 40000044）或 status === 1 都视为验证成功
      if ((res.data && res.data.status === 1) || (res as any).code === 40000044) {
        userStore.updateUserInfo({
          livePersonVerified: true,
          realNameVerified: true
        })

        uni.showToast({
          title: '验证成功',
          icon: 'success'
        })

        step.value = 3
      } else {
        uni.showToast({
          title: res.data?.msg || '验证失败，请重试',
          icon: 'none'
        })
      }
    } catch (error: any) {
      console.error('活体验证失败:', error)
      // 检查是否是"用户已认证"的错误
      if (error?.code === 40000044 || error?.msg?.includes('已认证')) {
        userStore.updateUserInfo({
          livePersonVerified: true,
          realNameVerified: true
        })

        uni.showToast({
          title: '验证成功',
          icon: 'success'
        })

        step.value = 3
        return
      }
      uni.showToast({
        title: error.message || '验证失败，请重试',
        icon: 'none'
      })
    } finally {
      uni.hideLoading()
    }
  } else {
    uni.showToast({
      title: '活体识别失败，请重试',
      icon: 'none'
    })
  }
}

// 注册事件监听
uni.$on('liveVerifyResult', handleLiveVerifyResult)

// 页面卸载时移除事件监听，防止重复注册
onUnload(() => {
  uni.$off('liveVerifyResult', handleLiveVerifyResult)
})

// 完成认证
const handleComplete = () => {
  uni.navigateTo({
    url: '/pages/auth/profile-form'
  })
}
</script>

<style scoped lang="scss">
.real-name-page {
  min-height: 100vh;
  padding: 32rpx;
  background: #f9f7f5;
}

// 步骤指示器
.auth-steps {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 48rpx 0 64rpx;

  .step {
    display: flex;
    flex-direction: column;
    align-items: center;

    .step-number {
      width: 64rpx;
      height: 64rpx;
      border-radius: 50%;
      background: #e8e6e3;
      color: #999;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 28rpx;
      font-weight: bold;
      margin-bottom: 16rpx;
      transition: all 0.3s;
    }

    .step-label {
      font-size: 24rpx;
      color: #999;
    }

    &.active .step-number {
      background: #3a3630;
      color: white;
    }

    &.active .step-label {
      color: #3a3630;
      font-weight: 500;
    }

    &.completed .step-number {
      background: #738b70;
      color: white;
    }
  }

  .step-line {
    width: 80rpx;
    height: 2rpx;
    background: #e8e6e3;
    margin: 0 16rpx 32rpx;
    transition: all 0.3s;

    &.active {
      background: #3a3630;
    }
  }
}

// 表单容器
.form-container {
  .form-group {
    margin-bottom: 32rpx;

    .label {
      display: block;
      font-size: 28rpx;
      color: #2c2c2c;
      margin-bottom: 16rpx;
      font-weight: 500;

      &.required::before {
        content: '* ';
        color: #946a6a;
      }
    }

    .hint {
      display: block;
      font-size: 24rpx;
      color: #999;
      margin-top: 16rpx;
    }
  }

  .id-card-upload {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 24rpx;

    .upload-box {
      position: relative;
      aspect-ratio: 1.6;
      border: 2rpx dashed #e8e6e3;
      border-radius: 16rpx;
      overflow: hidden;
      background: white;

      .uploaded-image {
        width: 100%;
        height: 100%;
      }

      .upload-placeholder {
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        background: #f9f7f5;

        .upload-icon {
          font-size: 64rpx;
          margin-bottom: 16rpx;
        }

        .upload-text {
          font-size: 24rpx;
          color: #666;
        }

        .upload-hint {
          font-size: 20rpx;
          color: #999;
          margin-top: 8rpx;
        }
      }

      .upload-loading {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;

        text {
          color: white;
          font-size: 24rpx;
        }
      }
    }
  }
}

// OCR识别结果
.ocr-result {
  margin-top: 32rpx;

  .result-title {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 28rpx;
    font-weight: bold;
    color: #2c2c2c;
    margin-bottom: 24rpx;
    padding-bottom: 16rpx;
    border-bottom: 1rpx solid #f0eeeb;

    .result-hint {
      font-size: 22rpx;
      font-weight: normal;
      color: #999;
    }
  }

  .form-group {
    margin-bottom: 24rpx;

    &:last-child {
      margin-bottom: 0;
    }

    .label {
      display: block;
      font-size: 26rpx;
      color: #2c2c2c;
      margin-bottom: 12rpx;
      font-weight: 500;

      &.required::before {
        content: '* ';
        color: #946a6a;
      }
    }

    .input {
      width: 100%;
      height: 80rpx;
      background: #f9f7f5;
      border-radius: 12rpx;
      padding: 0 24rpx;
      font-size: 28rpx;
      border: none;
    }

    .picker-input {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 80rpx;
      background: #f9f7f5;
      border-radius: 12rpx;
      padding: 0 24rpx;
      font-size: 28rpx;

      .placeholder {
        color: #bbb;
      }

      .arrow {
        font-size: 32rpx;
        color: #999;
        transform: rotate(90deg);
      }
    }
  }

  .gender-select {
    display: flex;
    gap: 24rpx;

    .gender-option {
      flex: 1;
      height: 80rpx;
      background: #f9f7f5;
      border-radius: 12rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 28rpx;
      color: #666;
      border: 2rpx solid transparent;
      transition: all 0.3s;

      &.active {
        background: rgba(58, 54, 48, 0.1);
        color: #3a3630;
        border-color: #3a3630;
        font-weight: 500;
      }
    }
  }
}

// 活体识别容器
.live-container {
  .live-card {
    text-align: center;
    padding: 64rpx 32rpx;

    .live-icon {
      font-size: 120rpx;
      margin-bottom: 32rpx;
    }

    .live-title {
      font-size: 36rpx;
      font-weight: bold;
      color: #2c2c2c;
      margin-bottom: 24rpx;
    }

    .live-desc {
      font-size: 28rpx;
      color: #666;
      line-height: 1.6;
      margin-bottom: 48rpx;
    }

    .live-tips {
      background: #f9f7f5;
      border-radius: 16rpx;
      padding: 24rpx;

      .tip-item {
        display: flex;
        align-items: center;
        gap: 16rpx;
        padding: 12rpx 0;

        .tip-icon {
          font-size: 28rpx;
        }

        .tip-text {
          font-size: 26rpx;
          color: #666;
        }
      }
    }
  }

  .button-group {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 24rpx;
    margin-top: 48rpx;

    button {
      border-radius: 24rpx;
      font-size: 28rpx;
      border: none;
    }

    .btn-outline {
      background: white;
      color: #3a3630;
      border: 2rpx solid #3a3630;
    }

    .btn-primary {
      background: #3a3630;
      color: white;
    }
  }
}

// 结果容器
.result-container {
  text-align: center;
  padding: 80rpx 0;

  .result-icon {
    width: 160rpx;
    height: 160rpx;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 96rpx;
    margin: 0 auto 48rpx;

    &.success {
      background: #738b70;
      color: white;
    }
  }

  .result-title {
    display: block;
    font-size: 40rpx;
    font-weight: bold;
    color: #2c2c2c;
    margin-bottom: 24rpx;
  }

  .result-desc {
    display: block;
    font-size: 28rpx;
    color: #777;
    line-height: 1.6;
    padding: 0 64rpx;
  }
}

.btn-primary {
  background: #3a3630;
  color: white;
  border-radius: 24rpx;
  font-size: 32rpx;
  border: none;
  font-weight: 500;

  &.disabled {
    background: #e8e6e3;
    color: #999;
  }
}

.card {
  background: white;
  border-radius: 24rpx;
  padding: 32rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.04);
}
</style>
