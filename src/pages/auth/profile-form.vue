<template>
  <view class="profile-form-page page">
    <!-- 进度条 -->
    <view class="progress-section">
      <view class="progress-bar">
        <view class="progress-fill" :style="{ width: progress + '%' }"></view>
      </view>
      <text class="progress-text">完成度: {{ progress }}%</text>
    </view>

    <!-- 基本信息 -->
    <view class="form-section card">
      <view class="section-header">
        <text class="section-title">基本信息</text>
      </view>

      <!-- 姓名（实名认证，只读） -->
      <view class="form-group">
        <text class="label">姓名</text>
        <view class="readonly-field">
          <text>{{ userStore.userInfo?.userAuth?.name || '未识别' }}</text>
        </view>
      </view>

      <!-- 联系电话 -->
      <view class="form-group">
        <text class="label required">联系电话</text>
        <input
          v-model="formData.contactPhone"
          class="input"
          type="tel"
          placeholder="请输入联系电话"
          maxlength="11"
          :adjust-position="true"
        />
      </view>

      <view v-if="isChef" class="form-group">
        <text class="label required">厨师等级</text>
        <picker :range="levelOptions" :value="levelIndex" @change="handleLevelChange">
          <view class="picker-input">
            <text :class="{ placeholder: !formData.level }">
              {{ formData.levelName || '请选择' }}
            </text>
            <text class="arrow">›</text>
          </view>
        </picker>
      </view>

      <!-- 服务经验（从业年限） -->
      <view class="form-group">
        <text class="label required">从业年限</text>
        <picker
          :range="experienceOptions"
          :value="experienceIndex"
          @change="handleExperienceChange"
        >
          <view class="picker-input">
            <text :class="{ placeholder: !formData.serviceExperience }">
              {{ formData.serviceExperienceName || '请选择' }}
            </text>
            <text class="arrow">›</text>
          </view>
        </picker>
      </view>

      <!-- 常驻地区 -->
      <view class="form-group">
        <text class="label required">常驻地区</text>
        <picker mode="region" @change="handleRegionChange">
          <view class="picker-input">
            <text :class="{ placeholder: !formData.provinceName }">
              {{ regionText || '请选择省市区' }}
            </text>
            <text class="arrow">›</text>
          </view>
        </picker>
      </view>

      <!-- 详细地址 -->
      <view class="form-group">
        <text class="label">详细地址</text>
        <input
          v-model="formData.address"
          class="input"
          placeholder="请输入详细地址"
          :adjust-position="true"
        />
      </view>

      <view v-if="isChef" class="form-group">
        <text class="label required">擅长菜系</text>
        <view class="cuisine-tags">
          <view
            v-for="cuisine in cuisineList"
            :key="cuisine.value"
            class="cuisine-tag"
            :class="{ active: formData.specialtyCuisine.includes(cuisine.value) }"
            @click="toggleCuisine(cuisine.value)"
          >
            {{ cuisine.label }}
          </view>
        </view>
      </view>

      <view class="form-group">
        <text class="label required">个人优势</text>
        <textarea
          v-model="formData.chefDesc"
          class="textarea"
          placeholder="请简要描述您的个人优势、获奖经历等"
          :adjust-position="true"
          maxlength="500"
        />
        <text class="char-count">{{ formData.chefDesc.length }}/500</text>
      </view>

      <view class="form-group">
        <text class="label">简短介绍</text>
        <input
          v-model="formData.chefSummary"
          class="input"
          placeholder="一句话介绍自己（将展示在列表页）"
          maxlength="50"
          :adjust-position="true"
        />
      </view>
    </view>

    <!-- 证件上传 -->
    <view class="form-section card">
      <view class="section-header">
        <text class="section-title">证件上传</text>
      </view>

      <view class="form-group">
        <text class="label required">健康证</text>
        <text class="hint">请上传有效期内的健康证</text>
        <ImageUploader v-model="formData.healthCertificateUrl" :max="1" />
      </view>

      <view v-if="isChef" class="form-group">
        <text class="label">厨师证(选填)</text>
        <text class="hint">如有厨师资格证书请上传</text>
        <ImageUploader v-model="formData.chefCertificateUrl" :max="1" />
      </view>

      <view class="form-group">
        <text class="label">居住证(选填)</text>
        <text class="hint">仅用于资料审核,不在页面展示</text>
        <ImageUploader v-model="formData.residencePermitUrl" :max="1" />
      </view>

      <view class="form-group">
        <text class="label required">形象照</text>
        <text class="hint warning">⚠️ 请上传穿戴厨师服、厨师帽的形象照</text>
        <ImageUploader v-model="formData.avatarPhotoUrl" :max="1" />
      </view>
    </view>

    <!-- 职业履历 -->
    <view class="form-section card">
      <view class="section-header">
        <text class="section-title">职业履历</text>
        <text class="section-desc">请填写您的工作经历,至少填写一条</text>
      </view>

      <view
        v-for="(history, index) in formData.workExperienceList"
        :key="index"
        class="history-item"
      >
        <view class="history-header">
          <text class="history-label">履历 {{ index + 1 }}</text>
          <text
            v-if="formData.workExperienceList.length > 1"
            class="btn-remove"
            @click="removeHistory(index)"
          >
            删除
          </text>
        </view>

        <view class="form-group">
          <text class="label required">工作单位</text>
          <input
            v-model="history.workUnit"
            class="input"
            placeholder="请输入工作单位名称"
            :adjust-position="true"
          />
        </view>

        <view class="form-group">
          <text class="label required">工作时间</text>
          <view class="date-range">
            <picker
              mode="date"
              :value="history.startTime"
              @change="(e) => (history.startTime = e.detail.value)"
            >
              <view class="date-input">
                <text :class="{ placeholder: !history.startTime }">
                  {{ history.startTime || '开始时间' }}
                </text>
              </view>
            </picker>
            <text class="date-separator">至</text>
            <picker
              mode="date"
              :value="history.endTime"
              @change="(e) => (history.endTime = e.detail.value)"
            >
              <view class="date-input">
                <text :class="{ placeholder: !history.endTime }">
                  {{ history.endTime || '结束时间' }}
                </text>
              </view>
            </picker>
          </view>
        </view>

        <view class="form-group">
          <text class="label required">职位/岗位</text>
          <input
            v-model="history.position"
            class="input"
            placeholder="请输入职位或岗位名称"
            :adjust-position="true"
          />
        </view>
      </view>

      <button class="btn-outline w-full" @click="addHistory">+ 添加履历</button>
    </view>

    <!-- 代表菜品(仅厨师) -->
    <view v-if="isChef" class="form-section card">
      <view class="section-header">
        <text class="section-title">代表菜品</text>
        <text class="section-desc">上传您的代表菜品图片,最多9张</text>
      </view>
      <ImageUploader v-model="formData.dishPhotos" :max="9" />
    </view>

    <!-- 邀请码 -->
    <view class="form-section card">
      <view class="section-header">
        <text class="section-title">邀请信息</text>
      </view>
      <view class="form-group">
        <text class="label">邀请码(选填)</text>
        <input
          v-model="formData.invitationCode"
          class="input"
          placeholder="如有邀请码请填写"
          :adjust-position="true"
        />
      </view>
    </view>

    <!-- 提交按钮 -->
    <view class="submit-section">
      <button
        class="btn-primary w-full"
        :class="{ disabled: !canSubmit }"
        :disabled="!canSubmit"
        :loading="submitting"
        @click="handleSubmit"
      >
        提交审核
      </button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { useUserStore } from '@/stores/user'
import ImageUploader from '@/components/image-uploader/image-uploader.vue'
import {
  checkChefUser,
  createChef,
  getCurrentUser,
  type ChefCreateParams,
  type ChefWorkExperience,
  type CurrentUserResponse,
  type ChefResponse,
  ChefType,
  ChefLevel,
  ServiceExperience,
  ChefLevelLabels,
  ServiceExperienceLabels,
  ChefLevelOptions,
  ServiceExperienceOptions,
  SpecialtyCuisineOptions
} from '@/api'
import dayjs from 'dayjs'

const userStore = useUserStore()
const submitting = ref(false)
const loading = ref(false)

// 使用全局选项
const cuisineList = SpecialtyCuisineOptions
const chefLevelList = ChefLevelOptions
const serviceExperienceList = ServiceExperienceOptions

// 判断是否为厨师（根据存储的 chefType）
const isChef = computed(() => userStore.userInfo?.chefType === 'CHEF')

// picker 显示用的 label 数组
const levelOptions = computed(() => {
  return isChef.value
    ? chefLevelList.map((item) => item.label)
    : serviceExperienceList.map((item) => item.label)
})

// 服务经验选项 label 数组
const experienceOptions = serviceExperienceList.map((item) => item.label)

// 等级选择器索引
const levelIndex = computed(() => {
  const list = isChef.value ? chefLevelList : serviceExperienceList
  const idx = list.findIndex((item) => item.value === formData.value.level)
  return idx >= 0 ? idx : -1
})

// 经验选择器索引
const experienceIndex = computed(() => {
  const idx = serviceExperienceList.findIndex(
    (item) => item.value === formData.value.serviceExperience
  )
  return idx >= 0 ? idx : -1
})

// 地区显示文本
const regionText = computed(() => {
  if (formData.value.provinceName) {
    return `${formData.value.provinceName} ${formData.value.cityName || ''} ${formData.value.countyName || ''}`
  }
  return ''
})

// 表单数据
const formData = ref<{
  contactPhone: string
  level: string
  levelName: string
  serviceExperience: string
  serviceExperienceName: string
  specialtyCuisine: string[]
  address: string
  provinceId?: number
  provinceName: string
  cityId?: number
  cityName: string
  countyId?: number
  countyName: string
  chefDesc: string
  chefSummary: string
  healthCertificateUrl: string[]
  chefCertificateUrl: string[]
  residencePermitUrl: string[]
  avatarPhotoUrl: string[]
  workExperienceList: ChefWorkExperience[]
  dishPhotos: string[]
  invitationCode: string
}>({
  contactPhone: '',
  level: '',
  levelName: '',
  serviceExperience: '',
  serviceExperienceName: '',
  specialtyCuisine: [],
  address: '',
  provinceId: undefined,
  provinceName: '',
  cityId: undefined,
  cityName: '',
  countyId: undefined,
  countyName: '',
  chefDesc: '',
  chefSummary: '',
  healthCertificateUrl: [],
  chefCertificateUrl: [],
  residencePermitUrl: [],
  avatarPhotoUrl: [],
  workExperienceList: [
    {
      workUnit: '',
      startTime: '',
      endTime: '',
      position: ''
    }
  ],
  dishPhotos: [],
  invitationCode: ''
})

// 初始化表单数据（用于数据回显）
const initFormData = (user: CurrentUserResponse & ChefResponse) => {
  // 工作履历转换（时间戳转日期字符串）
  const workHistoryList = (user.workExperienceList || []).map((item: ChefWorkExperience) => ({
    workUnit: item.workUnit || '',
    startTime: item.startTime ? dayjs(Number(item.startTime)).format('YYYY-MM-DD') : '',
    endTime: item.endTime ? dayjs(Number(item.endTime)).format('YYYY-MM-DD') : '',
    position: item.position || ''
  }))

  // 预填手机号
  formData.value.contactPhone = user.contactPhone || user.phone || ''

  // 厨师等级
  if (user.chefLevel) {
    formData.value.level = user.chefLevel
    formData.value.levelName = ChefLevelLabels[user.chefLevel as ChefLevel] || ''
  }

  // 服务经验
  if (user.serviceExperience) {
    formData.value.serviceExperience = user.serviceExperience
    formData.value.serviceExperienceName =
      ServiceExperienceLabels[user.serviceExperience as ServiceExperience] || ''
  }

  // 擅长菜系
  if (user.specialtyCuisine && user.specialtyCuisine.length > 0) {
    formData.value.specialtyCuisine = user.specialtyCuisine
  }

  // 地区信息
  if (user.provinceName) {
    formData.value.provinceId = user.provinceId
    formData.value.provinceName = user.provinceName
    formData.value.cityId = user.cityId
    formData.value.cityName = user.cityName || ''
    formData.value.countyId = user.countyId
    formData.value.countyName = user.countyName || ''
  }

  // 详细地址
  if (user.address) {
    formData.value.address = user.address
  }

  // 个人优势
  if (user.chefDesc) {
    formData.value.chefDesc = user.chefDesc
  }

  // 简短介绍
  if (user.chefSummary) {
    formData.value.chefSummary = user.chefSummary
  }

  // 证件照片
  if (user.healthCertificateUrl) {
    formData.value.healthCertificateUrl = [user.healthCertificateUrl]
  }
  if (user.chefCertificateUrl) {
    formData.value.chefCertificateUrl = [user.chefCertificateUrl]
  }
  if (user.residencePermitUrl) {
    formData.value.residencePermitUrl = [user.residencePermitUrl]
  }
  if (user.avatarPhotoUrl) {
    formData.value.avatarPhotoUrl = [user.avatarPhotoUrl]
  }

  // 菜品展示
  if (user.dishPhotos && user.dishPhotos.length > 0) {
    formData.value.dishPhotos = user.dishPhotos
  }

  // 工作履历
  if (workHistoryList.length > 0) {
    formData.value.workExperienceList = workHistoryList
  }
}

// 获取用户信息
const fetchUserInfo = async () => {
  loading.value = true
  try {
    const res = await getCurrentUser()
    if (res.data) {
      const userData = res.data
      // 更新 store 中的用户信息
      userStore.updateUserInfo({
        avatar: userData.avatar,
        nickName: userData.nickName,
        realName: userData.realName,
        phone: userData.phone,
        inviteCode: userData.inviteCode,
        isAdmin: userData.isAdmin,
        verified: userData.verified,
        userAuth: userData.userAuth,
        chef: userData.chef,
        ...(userData.chef || {})
      })
      // 如果有厨师信息，初始化表单数据（用于数据回显）
      if (userData.chef) {
        initFormData({
          ...userData,
          ...(userData.chef || {})
        } as CurrentUserResponse & ChefResponse)
      } else {
        // 没有厨师信息，只预填手机号
        if (userData.phone) {
          formData.value.contactPhone = userData.phone
        }
      }
    }
  } catch (error) {
    console.error('获取用户信息失败:', error)
    // 如果获取失败，使用 store 中的数据预填手机号
    if (userStore.userInfo?.phone) {
      formData.value.contactPhone = userStore.userInfo.phone
    }
  } finally {
    loading.value = false
  }
}

onLoad(async () => {
  // 获取用户信息并回显数据
  await fetchUserInfo()

  // 读取本地存储的邀请码（从邀请分享页面跳转过来时）
  const pendingInviteCode = uni.getStorageSync('pendingInviteCode')
  if (pendingInviteCode && !formData.value.invitationCode) {
    formData.value.invitationCode = pendingInviteCode
    // 注意：不在这里清除邀请码，而是在提交成功后清除
    // 避免用户中途退出后重新登录时邀请码丢失
  }

  // 检查是否已注册
  try {
    const res = await checkChefUser()
    if (res.data === true) {
      uni.showModal({
        title: '提示',
        content: '您已注册，无需重复注册',
        showCancel: false,
        success: () => {
          uni.reLaunch({
            url: '/pages/home/workbench'
          })
        }
      })
    }
  } catch (error) {
    console.error('检查注册状态失败:', error)
  }
})

// 处理等级选择
const handleLevelChange = (e: any) => {
  const index = e.detail.value
  const list = isChef.value ? chefLevelList : serviceExperienceList
  formData.value.level = list[index].value
  formData.value.levelName = list[index].label
}

// 处理经验选择
const handleExperienceChange = (e: any) => {
  const index = e.detail.value
  formData.value.serviceExperience = serviceExperienceList[index].value
  formData.value.serviceExperienceName = serviceExperienceList[index].label
}

// 处理地区选择
const handleRegionChange = (e: any) => {
  const { value, code } = e.detail
  const [province, city, county] = value
  const [provinceId, cityId, countyId] = code || []
  formData.value.provinceName = province
  formData.value.cityName = city
  formData.value.countyName = county
  formData.value.provinceId = provinceId ? Number(provinceId) : undefined
  formData.value.cityId = cityId ? Number(cityId) : undefined
  formData.value.countyId = countyId ? Number(countyId) : undefined
}

// 切换菜系选择
const toggleCuisine = (cuisine: string) => {
  const index = formData.value.specialtyCuisine.indexOf(cuisine)
  if (index > -1) {
    formData.value.specialtyCuisine.splice(index, 1)
  } else {
    formData.value.specialtyCuisine.push(cuisine)
  }
}

// 添加履历
const addHistory = () => {
  formData.value.workExperienceList.push({
    workUnit: '',
    startTime: '',
    endTime: '',
    position: ''
  })
}

// 删除履历
const removeHistory = (index: number) => {
  uni.showModal({
    title: '提示',
    content: '确定要删除这条履历吗?',
    success: (res) => {
      if (res.confirm) {
        formData.value.workExperienceList.splice(index, 1)
      }
    }
  })
}

// 计算年龄（支持时间戳字符串和日期字符串）
const calculateAge = (birthday: string): number => {
  if (!birthday) return 0
  // 如果是纯数字字符串（时间戳），转换为数字
  const birthdayValue = /^\d+$/.test(birthday) ? Number(birthday) : birthday
  return dayjs().diff(dayjs(birthdayValue), 'year')
}

// 计算完成进度
const progress = computed(() => {
  let completed = 0
  const total = isChef.value ? 10 : 7

  if (formData.value.contactPhone) completed++
  if (isChef.value && formData.value.level) completed++
  if (formData.value.serviceExperience) completed++
  if (formData.value.provinceName) completed++
  if (formData.value.chefDesc) completed++
  if (formData.value.healthCertificateUrl.length > 0) completed++
  if (formData.value.avatarPhotoUrl.length > 0) completed++

  const hasValidHistory = formData.value.workExperienceList.some(
    (h: ChefWorkExperience) => h.workUnit && h.startTime && h.endTime && h.position
  )
  if (hasValidHistory) completed++

  if (isChef.value && formData.value.specialtyCuisine.length > 0) completed++
  if (isChef.value && formData.value.dishPhotos.length > 0) completed++

  return Math.round((completed / total) * 100)
})

// 是否可以提交
const canSubmit = computed(() => {
  // 基础校验：联系电话、从业年限、常驻地区、个人优势、健康证、形象照
  const baseValid =
    formData.value.contactPhone &&
    formData.value.serviceExperience &&
    formData.value.provinceName &&
    formData.value.chefDesc &&
    formData.value.healthCertificateUrl.length > 0 &&
    formData.value.avatarPhotoUrl.length > 0

  const hasValidHistory = formData.value.workExperienceList.some(
    (h: ChefWorkExperience) => h.workUnit && h.startTime && h.endTime && h.position
  )

  if (isChef.value) {
    // 厨师还需要：厨师等级、擅长菜系、代表菜品
    return (
      baseValid &&
      formData.value.level &&
      formData.value.specialtyCuisine.length > 0 &&
      formData.value.dishPhotos.length > 0 &&
      hasValidHistory
    )
  }

  // 服务员不需要厨师等级、擅长菜系、代表菜品
  return baseValid && hasValidHistory
})

// 提交表单
const handleSubmit = async () => {
  if (!canSubmit.value) return

  // 验证手机号格式
  if (!/^1[3-9]\d{9}$/.test(formData.value.contactPhone)) {
    uni.showToast({
      title: '请输入正确的手机号',
      icon: 'none'
    })
    return
  }

  submitting.value = true
  uni.showLoading({ title: '提交中...', mask: true })

  try {
    // 获取用户实名认证信息
    const userAuth = userStore.userInfo?.userAuth

    // 构建请求参数
    const params: ChefCreateParams = {
      // 必填字段（从 userAuth 获取）
      chefName: userAuth?.name || '',
      idCardNo: userAuth?.idCardNo || '',
      gender: userAuth?.gender || '',
      age: calculateAge(userAuth?.birthday || ''),
      contactPhone: formData.value.contactPhone,

      // 人员类型
      chefType: isChef.value ? ChefType.CHEF : ChefType.WAITER,

      // 等级
      chefLevel: isChef.value ? formData.value.level : undefined,

      // 生日（从 userAuth 获取）
      birthday: userAuth?.birthday,

      // 服务经验
      serviceExperience: formData.value.serviceExperience,
      serviceExperienceName: formData.value.serviceExperienceName,

      // 地区信息
      provinceId: formData.value.provinceId,
      provinceName: formData.value.provinceName,
      cityId: formData.value.cityId,
      cityName: formData.value.cityName,
      countyId: formData.value.countyId,
      countyName: formData.value.countyName,
      address: formData.value.address,

      // 个人介绍
      chefDesc: formData.value.chefDesc,
      chefSummary: formData.value.chefSummary,

      // 证件照片（身份证照片从 userAuth 或 userInfo 临时字段获取）
      idCardFrontUrl: userAuth?.idCardFrontUrl || userStore.userInfo?.idCardFrontUrl,
      idCardBackUrl: userAuth?.idCardBackUrl || userStore.userInfo?.idCardBackUrl,
      healthCertificateUrl: formData.value.healthCertificateUrl[0],
      chefCertificateUrl: isChef.value ? formData.value.chefCertificateUrl[0] : undefined,
      residencePermitUrl: formData.value.residencePermitUrl[0],
      avatarPhotoUrl: formData.value.avatarPhotoUrl[0],

      // 擅长菜系
      specialtyCuisine: isChef.value ? formData.value.specialtyCuisine : undefined,

      // 菜品展示
      dishPhotos: isChef.value ? formData.value.dishPhotos : undefined,

      // 工作履历
      workExperienceList: formData.value.workExperienceList.filter(
        (h: ChefWorkExperience) => h.workUnit && h.startTime && h.position
      ),

      // 邀请码
      invitationCode: formData.value.invitationCode || undefined
    }

    const res = await createChef(params)

    if (res.data === true) {
      // 更新用户信息，包含 chefType
      userStore.updateUserInfo({
        profileCompleted: true,
        chefType: isChef.value ? 'CHEF' : 'WAITER'
      })

      // 注册成功后清除邀请码
      uni.removeStorageSync('pendingInviteCode')

      uni.hideLoading()
      uni.showToast({
        title: '提交成功',
        icon: 'success'
      })

      // 跳转到工作台
      setTimeout(() => {
        uni.reLaunch({
          url: '/pages/home/workbench'
        })
      }, 1500)
    } else {
      throw new Error('提交失败')
    }
  } catch (error: any) {
    console.error('提交失败:', error)
    uni.hideLoading()
    uni.showToast({
      title: error.msg || '提交失败，请重试',
      icon: 'none'
    })
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped lang="scss">
.profile-form-page {
  min-height: 100vh;
  padding: 32rpx;
  padding-bottom: calc(32rpx + env(safe-area-inset-bottom));
  background: #f9f7f5;
}

// 进度区域
.progress-section {
  margin-bottom: 32rpx;

  .progress-bar {
    height: 16rpx;
    background: #e8e6e3;
    border-radius: 16rpx;
    overflow: hidden;
    margin-bottom: 16rpx;

    .progress-fill {
      height: 100%;
      background: linear-gradient(90deg, #3a3630, #738b70);
      transition: width 0.3s;
      border-radius: 16rpx;
    }
  }

  .progress-text {
    display: block;
    text-align: center;
    font-size: 24rpx;
    color: #8b7d6b;
  }
}

// 表单区块
.form-section {
  margin-bottom: 32rpx;
  background: white;
  border-radius: 24rpx;
  padding: 32rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.04);

  .section-header {
    margin-bottom: 32rpx;

    .section-title {
      display: block;
      font-size: 32rpx;
      font-weight: bold;
      color: #2c2c2c;
      margin-bottom: 8rpx;
    }

    .section-desc {
      display: block;
      font-size: 24rpx;
      color: #999;
    }
  }

  .form-group {
    margin-bottom: 32rpx;

    &:last-child {
      margin-bottom: 0;
    }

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
      margin-bottom: 16rpx;

      &.warning {
        color: #d4b98c;
        font-weight: 500;
      }
    }

    .input {
      width: 100%;
      height: 88rpx;
      background: #f9f7f5;
      border-radius: 16rpx;
      padding: 0 32rpx;
      font-size: 28rpx;
      border: none;
    }

    .textarea {
      width: 100%;
      min-height: 200rpx;
      background: #f9f7f5;
      border-radius: 16rpx;
      padding: 24rpx 32rpx;
      font-size: 28rpx;
      border: none;
      line-height: 1.6;
    }

    .char-count {
      display: block;
      text-align: right;
      font-size: 22rpx;
      color: #999;
      margin-top: 8rpx;
    }

    .picker-input {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 88rpx;
      background: #f9f7f5;
      border-radius: 16rpx;
      padding: 0 32rpx;
      font-size: 28rpx;

      .placeholder {
        color: #bbb;
      }

      .arrow {
        font-size: 40rpx;
        color: #999;
        transform: rotate(90deg);
      }
    }

    .readonly-field {
      height: 88rpx;
      background: #f0eeeb;
      border-radius: 16rpx;
      padding: 0 32rpx;
      display: flex;
      align-items: center;
      font-size: 28rpx;
      color: #666;
    }
  }
}

// 菜系标签
.cuisine-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;

  .cuisine-tag {
    padding: 16rpx 32rpx;
    background: #f9f7f5;
    border-radius: 48rpx;
    font-size: 26rpx;
    color: #8b7d6b;
    border: 2rpx solid #e8e6e3;
    transition: all 0.3s;

    &.active {
      background: rgba(212, 185, 140, 0.15);
      color: #3a3630;
      border-color: #d4b98c;
      font-weight: 500;
    }
  }
}

// 履历项
.history-item {
  background: #f9f7f5;
  border-radius: 16rpx;
  padding: 32rpx;
  margin-bottom: 24rpx;

  .history-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24rpx;

    .history-label {
      font-size: 28rpx;
      font-weight: bold;
      color: #3a3630;
    }

    .btn-remove {
      font-size: 26rpx;
      color: #946a6a;
      padding: 8rpx 16rpx;
    }
  }

  .form-group {
    .input {
      background: white;
    }
  }
}

// 日期范围
.date-range {
  display: flex;
  align-items: center;
  gap: 16rpx;

  .date-input {
    flex: 1;
    height: 88rpx;
    background: white;
    border-radius: 16rpx;
    padding: 0 32rpx;
    display: flex;
    align-items: center;

    text {
      font-size: 28rpx;
      color: #2c2c2c;

      &.placeholder {
        color: #bbb;
      }
    }
  }

  .date-separator {
    font-size: 24rpx;
    color: #999;
    flex-shrink: 0;
  }
}

// 提交区域
.submit-section {
  margin-top: 48rpx;
  padding-bottom: 32rpx;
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

.btn-outline {
  background: white;
  color: #3a3630;
  border: 2rpx solid #3a3630;
  border-radius: 24rpx;
  font-size: 28rpx;
  font-weight: 500;
}
</style>
