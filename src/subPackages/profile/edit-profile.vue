<template>
  <view class="edit-profile-page page">
    <!-- 头像区域 -->
    <view class="avatar-section">
      <view class="avatar-wrapper">
        <view class="avatar avatar-xlarge" @click="handleAvatarUpload">
          <image
            v-if="formData.avatar"
            :src="formData.avatar"
            class="avatar-img"
            mode="aspectFill"
          />
          <text v-else class="avatar-text">{{ userInitial }}</text>
        </view>
        <view class="avatar-upload-btn" @click="handleAvatarUpload">
          <text>📷</text>
        </view>
      </view>
      <text class="avatar-tip">点击相机图标更换头像</text>
    </view>

    <!-- 基本信息 -->
    <view class="form-section card">
      <text class="section-title">基本信息</text>

      <view class="form-group">
        <text class="form-label">姓名</text>
        <input
          v-model="formData.chefName"
          class="form-input"
          placeholder="请输入真实姓名"
          :adjust-position="true"
        />
      </view>

      <view class="form-group">
        <text class="form-label">手机号</text>
        <input
          v-model="formData.contactPhone"
          class="form-input disabled"
          disabled
          :adjust-position="true"
        />
        <text class="form-hint">手机号不可修改</text>
      </view>

      <view class="form-group">
        <text class="form-label">性别</text>
        <radio-group @change="formData.gender = $event.detail.value">
          <view class="radio-group">
            <label class="radio-item">
              <radio value="MALE" :checked="formData.gender === 'MALE'" />
              <text>男</text>
            </label>
            <label class="radio-item">
              <radio value="FEMALE" :checked="formData.gender === 'FEMALE'" />
              <text>女</text>
            </label>
          </view>
        </radio-group>
      </view>

      <view class="form-group">
        <text class="form-label">出生日期</text>
        <picker
          mode="date"
          :value="formData.birthday"
          @change="formData.birthday = $event.detail.value"
        >
          <view class="picker-input">
            <text :class="{ placeholder: !formData.birthday }">
              {{ formData.birthday || '请选择出生日期' }}
            </text>
          </view>
        </picker>
      </view>

      <view class="form-group">
        <text class="form-label">常驻地址</text>
        <input
          v-model="formData.address"
          class="form-input"
          placeholder="请输入您的常驻地址"
          :adjust-position="true"
        />
      </view>
    </view>

    <!-- 证件上传 -->
    <view class="form-section card">
      <text class="section-title">证件上传</text>

      <view class="form-group">
        <text class="form-label">居住证(选填)</text>
        <text class="form-hint">仅用于资料审核,不在页面展示</text>
        <ImageUploader v-model="formData.residencePermitUrl" :max="1" />
      </view>

      <view class="form-group">
        <text class="form-label">形象照</text>
        <text class="form-hint warning">⚠️ 请上传穿戴厨师服、厨师帽的形象照</text>
        <ImageUploader v-model="formData.avatarPhotoUrl" :max="1" />
      </view>
    </view>

    <!-- 职业履历 -->
    <view class="form-section card">
      <text class="section-title">职业履历</text>

      <view v-for="(item, index) in formData.workExperienceList" :key="index" class="history-item">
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
          <text class="form-label">工作单位</text>
          <input
            v-model="item.workUnit"
            class="form-input"
            placeholder="请输入工作单位名称"
            :adjust-position="true"
          />
        </view>

        <view class="form-group">
          <text class="form-label">工作时间</text>
          <view class="date-range">
            <picker
              mode="date"
              :value="item.startTime"
              @change="item.startTime = $event.detail.value"
            >
              <view class="date-input">
                <text :class="{ placeholder: !item.startTime }">
                  {{ item.startTime || '开始时间' }}
                </text>
              </view>
            </picker>
            <text class="date-separator">至</text>
            <picker
              mode="date"
              :value="item.endTime"
              @change="item.endTime = $event.detail.value"
            >
              <view class="date-input">
                <text :class="{ placeholder: !item.endTime }">
                  {{ item.endTime || '结束时间' }}
                </text>
              </view>
            </picker>
          </view>
        </view>

        <view class="form-group">
          <text class="form-label">职位/岗位</text>
          <input
            v-model="item.position"
            class="form-input"
            placeholder="请输入职位或岗位名称"
            :adjust-position="true"
          />
        </view>
      </view>

      <button class="btn-outline w-full" @click="addHistory">+ 添加履历</button>
    </view>

    <!-- 厨师信息 -->
    <view v-if="userStore.userInfo?.chefType === 'CHEF'" class="form-section card">
      <text class="section-title">厨师信息</text>

      <view class="form-group">
        <text class="form-label">厨师等级</text>
        <picker
          :range="chefLevelPickerOptions"
          :value="chefLevelIndex"
          @change="formData.chefLevel = ChefLevelOptions[$event.detail.value].value"
        >
          <view class="picker-input">
            <text :class="{ placeholder: !formData.chefLevel }">
              {{ chefLevelDisplayText }}
            </text>
          </view>
        </picker>
      </view>

      <view class="form-group">
        <text class="form-label">擅长菜系</text>
        <view class="cuisine-tags">
          <view
            v-for="cuisine in SpecialtyCuisineOptions"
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
        <text class="form-label">从业年限</text>
        <picker
          :range="serviceExperiencePickerOptions"
          :value="serviceExperienceIndex"
          @change="formData.serviceExperience = ServiceExperienceOptions[$event.detail.value].value"
        >
          <view class="picker-input">
            <text :class="{ placeholder: !formData.serviceExperience }">
              {{ serviceExperienceDisplayText }}
            </text>
          </view>
        </picker>
      </view>

      <view class="form-group">
        <text class="form-label">个人简介</text>
        <textarea
          v-model="formData.chefDesc"
          class="form-textarea"
          placeholder="介绍一下您的厨艺特长和经验..."
          :adjust-position="true"
        />
      </view>
    </view>

    <!-- 服务员信息 -->
    <view v-if="userStore.userInfo?.chefType === 'WAITER'" class="form-section card">
      <text class="section-title">服务员信息</text>

      <view class="form-group">
        <text class="form-label">从业年限</text>
        <picker
          :range="serviceExperiencePickerOptions"
          :value="serviceExperienceIndex"
          @change="formData.serviceExperience = ServiceExperienceOptions[$event.detail.value].value"
        >
          <view class="picker-input">
            <text :class="{ placeholder: !formData.serviceExperience }">
              {{ serviceExperienceDisplayText }}
            </text>
          </view>
        </picker>
      </view>

      <view class="form-group">
        <text class="form-label">个人简介</text>
        <textarea
          v-model="formData.chefDesc"
          class="form-textarea"
          placeholder="介绍一下您的服务经验和特长..."
          :adjust-position="true"
        />
      </view>
    </view>

    <!-- 保存按钮 -->
    <view class="save-section">
      <button class="btn-primary w-full" @click="handleSave">保存</button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useUserStore } from '@/stores/user'
import ImageUploader from '@/components/image-uploader/image-uploader.vue'
import {
  Gender,
  ChefLevel,
  ServiceExperience,
  ChefLevelLabels,
  ServiceExperienceLabels,
  SpecialtyCuisineOptions,
  ChefLevelOptions,
  ServiceExperienceOptions,
  modifyChef,
  getCurrentUser,
  type ChefWorkExperience,
  type ChefModifyParams,
  type CurrentUserResponse,
  type ChefResponse
} from '@/api/chef'
import dayjs from 'dayjs'

const userStore = useUserStore()

interface WorkExperience {
  workUnit: string
  startTime: string
  endTime: string
  position: string
}

const formData = ref({
  avatar: '',
  chefName: '',
  contactPhone: '',
  gender: '',
  birthday: '',
  address: '',
  chefLevel: '',
  serviceExperience: '',
  specialtyCuisine: [] as string[],
  chefDesc: '',
  residencePermitUrl: [] as string[],
  avatarPhotoUrl: [] as string[],
  workExperienceList: [
    {
      workUnit: '',
      startTime: '',
      endTime: '',
      position: ''
    }
  ] as WorkExperience[]
})

const userInitial = computed(() => {
  const name = formData.value.chefName || '用户'
  return name.charAt(0)
})

// picker 显示用的 label 数组（从全局 Labels 映射生成）
const chefLevelPickerOptions = Object.values(ChefLevelLabels)
const serviceExperiencePickerOptions = Object.values(ServiceExperienceLabels)

// 显示文本计算属性
const chefLevelDisplayText = computed(() => {
  return ChefLevelLabels[formData.value.chefLevel as ChefLevel] || '请选择'
})

const serviceExperienceDisplayText = computed(() => {
  return ServiceExperienceLabels[formData.value.serviceExperience as ServiceExperience] || '请选择'
})

const chefLevelIndex = computed(() => {
  const idx = ChefLevelOptions.findIndex((item) => item.value === formData.value.chefLevel)
  return idx >= 0 ? idx : -1
})

const serviceExperienceIndex = computed(() => {
  const idx = ServiceExperienceOptions.findIndex(
    (item) => item.value === formData.value.serviceExperience
  )
  return idx >= 0 ? idx : -1
})

const handleAvatarUpload = () => {
  uni.chooseImage({
    count: 1,
    sizeType: ['compressed'],
    sourceType: ['album', 'camera'],
    success: (res) => {
      formData.value.avatar = res.tempFilePaths[0]
    }
  })
}

const toggleCuisine = (cuisine: string) => {
  const index = formData.value.specialtyCuisine.indexOf(cuisine)
  if (index > -1) {
    formData.value.specialtyCuisine.splice(index, 1)
  } else {
    formData.value.specialtyCuisine.push(cuisine)
  }
}

const addHistory = () => {
  formData.value.workExperienceList.push({
    workUnit: '',
    startTime: '',
    endTime: '',
    position: ''
  })
}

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

const saving = ref(false)

const handleSave = async () => {
  const user = userStore.userInfo
  if (!user?.chefId) {
    uni.showToast({
      title: '用户信息不完整',
      icon: 'none'
    })
    return
  }

  if (!formData.value.chefName) {
    uni.showToast({
      title: '请输入姓名',
      icon: 'none'
    })
    return
  }

  if (saving.value) return
  saving.value = true

  try {
    // 构建请求参数（formData 中存储的已经是枚举值，可直接使用）
    const params: ChefModifyParams = {
      chefId: user.chefId,
      chefName: formData.value.chefName,
      contactPhone: formData.value.contactPhone || user.contactPhone || '',
      gender: formData.value.gender || user.gender || Gender.MALE,
      idCardNo: user.idCardNo || '',
      age: user.age || 0,
      address: formData.value.address,
      avatarPhotoUrl: formData.value.avatarPhotoUrl[0] || undefined,
      birthday: formData.value.birthday || undefined,
      chefDesc: formData.value.chefDesc || undefined,
      chefLevel: formData.value.chefLevel || undefined,
      chefType: user.chefType,
      residencePermitUrl: formData.value.residencePermitUrl[0] || undefined,
      specialtyCuisine: formData.value.specialtyCuisine.length > 0 ? formData.value.specialtyCuisine : undefined,
      serviceExperience: formData.value.serviceExperience || undefined,
      workExperienceList: formData.value.workExperienceList
        .filter((item: WorkExperience) => item.workUnit || item.position)
        .map((item: WorkExperience) => ({
          workUnit: item.workUnit,
          position: item.position,
          startTime: item.startTime ? String(dayjs(item.startTime).valueOf()) : undefined,
          endTime: item.endTime ? String(dayjs(item.endTime).valueOf()) : undefined
        }))
    }

    await modifyChef(params)

    // 编辑成功后重新获取用户信息并更新 store
    const res = await getCurrentUser()
    if (res.data) {
      const userData = res.data
      // 将 chef 信息平铺到 userInfo
      userStore.updateUserInfo({
        avatar: userData.avatar,
        nickName: userData.nickName,
        realName: userData.realName,
        phone: userData.phone,
        inviteCode: userData.inviteCode,
        isAdmin: userData.isAdmin,
        verified: userData.verified,
        // 平铺 chef 信息
        chef: userData.chef,
        ...(userData.chef || {})
      })
    }

    uni.showToast({
      title: '保存成功!',
      icon: 'success'
    })

    setTimeout(() => {
      uni.navigateBack()
    }, 1500)
  } catch (error) {
    console.error('保存失败:', error)
    uni.showToast({
      title: '保存失败',
      icon: 'none'
    })
  } finally {
    saving.value = false
  }
}

// 加载状态
const loading = ref(false)

// 初始化表单数据（存储枚举值，显示时通过 Labels 映射转换）
const initFormData = (user: CurrentUserResponse & ChefResponse) => {
  // 工作履历转换（时间戳转日期字符串）
  const workExperienceList = (user.workExperienceList || []).map((item: ChefWorkExperience) => ({
    workUnit: item.workUnit || '',
    startTime: item.startTime ? dayjs(Number(item.startTime)).format('YYYY-MM-DD') : '',
    endTime: item.endTime ? dayjs(Number(item.endTime)).format('YYYY-MM-DD') : '',
    position: item.position || ''
  }))

  formData.value = {
    avatar: user.avatar || '',
    chefName: user.chefName || user.realName || '',
    contactPhone: user.phone || user.contactPhone || '',
    gender: user.gender || '',
    birthday: user.birthday ? dayjs(Number(user.birthday)).format('YYYY-MM-DD') : '',
    address: user.address || '',
    chefLevel: user.chefLevel || '',
    serviceExperience: user.serviceExperience || '',
    specialtyCuisine: user.specialtyCuisine || [],
    chefDesc: user.chefDesc || '',
    residencePermitUrl: user.residencePermitUrl ? [user.residencePermitUrl] : [],
    avatarPhotoUrl: user.avatarPhotoUrl ? [user.avatarPhotoUrl] : [],
    workExperienceList:
      workExperienceList.length > 0
        ? workExperienceList
        : [
            {
              workUnit: '',
              startTime: '',
              endTime: '',
              position: ''
            }
          ]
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
        chef: userData.chef,
        ...(userData.chef || {})
      })
      // 初始化表单数据，合并用户信息和厨师信息
      initFormData({
        ...userData,
        ...(userData.chef || {})
      } as CurrentUserResponse & ChefResponse)
    }
  } catch (error) {
    console.error('获取用户信息失败:', error)
    // 如果获取失败，使用 store 中的数据
    const user = userStore.userInfo
    if (user) {
      initFormData(user as CurrentUserResponse & ChefResponse)
    }
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchUserInfo()
})
</script>

<style scoped lang="scss">
.edit-profile-page {
  min-height: 100vh;
  padding: 32rpx;
  padding-bottom: 160rpx;
  background: #f9f7f5;
}

.avatar-section {
  text-align: center;
  padding: 96rpx 0;
  background: white;
  border-radius: 24rpx;
  margin-bottom: 24rpx;
}

.avatar-wrapper {
  position: relative;
  display: inline-block;
  margin-bottom: 24rpx;
}

.avatar-xlarge {
  width: 200rpx;
  height: 200rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, #3a3630, #8b7d6b);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.avatar-img {
  width: 100%;
  height: 100%;
}

.avatar-text {
  font-size: 72rpx;
  font-weight: bold;
  color: white;
}

.avatar-upload-btn {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 64rpx;
  height: 64rpx;
  border-radius: 50%;
  background: #3a3630;
  border: 4rpx solid white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32rpx;
}

.avatar-tip {
  display: block;
  font-size: 24rpx;
  color: #bbb;
}

.form-section {
  margin-bottom: 24rpx;

  .section-title {
    display: block;
    font-size: 32rpx;
    font-weight: bold;
    color: #2c2c2c;
    margin-bottom: 32rpx;
    padding-bottom: 16rpx;
    border-bottom: 4rpx solid #3a3630;
  }

  .form-group {
    margin-bottom: 32rpx;

    &:last-child {
      margin-bottom: 0;
    }
  }

  .form-label {
    display: block;
    font-size: 28rpx;
    font-weight: 500;
    color: #2c2c2c;
    margin-bottom: 16rpx;
  }

  .form-input,
  .form-textarea {
    width: 100%;
    height: 88rpx;
    background: white;
    border-radius: 24rpx;
    padding: 0 32rpx;
    font-size: 28rpx;
    border: none;
    box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.04);

    &.disabled {
      background: #f0eeeb;
      color: #bbb;
    }
  }

  .form-textarea {
    min-height: 200rpx;
    line-height: 1.6;
  }

  .form-hint {
    display: block;
    font-size: 24rpx;
    color: #bbb;
    margin-top: 12rpx;

    &.warning {
      color: #d4b98c;
      font-weight: 500;
    }
  }

  .picker-input,
  .date-input {
    padding: 24rpx 32rpx;
    border: 2rpx solid #e8e6e3;
    border-radius: 16rpx;
    background: #f9f7f5;

    text {
      font-size: 28rpx;
      color: #2c2c2c;

      &.placeholder {
        color: #bbb;
      }
    }
  }

  .radio-group {
    display: flex;
    gap: 48rpx;
  }

  .radio-item {
    display: flex;
    align-items: center;
    gap: 16rpx;

    radio {
      transform: scale(1.2);
    }

    text {
      font-size: 28rpx;
      color: #2c2c2c;
    }
  }
}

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
}

.date-range {
  display: flex;
  align-items: center;
  gap: 16rpx;

  .date-input {
    flex: 1;
  }

  .date-separator {
    font-size: 24rpx;
    color: #999;
  }
}

.cuisine-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;

  .cuisine-tag {
    padding: 12rpx 32rpx;
    background: #f0eeeb;
    border-radius: 48rpx;
    font-size: 26rpx;
    color: #999;
    border: 2rpx solid transparent;
    transition: all 0.3s;

    &.active {
      background: rgba(212, 185, 140, 0.15);
      color: #3a3630;
      border-color: #d4b98c;
      font-weight: 500;
    }
  }
}

.btn-outline {
  height: 88rpx;
  background: white;
  color: #3a3630;
  border: 2rpx solid #3a3630;
  border-radius: 24rpx;
  font-size: 28rpx;
  font-weight: 500;
}

.save-section {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 32rpx;
  background: white;
  box-shadow: 0 -4rpx 16rpx rgba(0, 0, 0, 0.08);
  z-index: 1;
  .btn-primary {
    height: 96rpx;
    background: #3a3630;
    color: white;
    border-radius: 24rpx;
    font-size: 32rpx;
    border: none;
    font-weight: 500;
  }
}
</style>
