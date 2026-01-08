# 掌灯私宴运营端 - UI升级实施指南

## 📋 文档信息
- **项目名称**: 掌灯私宴运营端小程序 UI升级
- **版本**: v2.0.0
- **实施周期**: 预计分4个阶段完成
- **更新日期**: 2025-12-18

---

## 🎯 一、升级目标

### 1.1 核心目标
1. **提升品牌形象**: 打造高端奢华的视觉体验
2. **优化用户体验**: 简化操作流程,提升使用效率
3. **增强专业感**: 建立统一的设计语言和视觉规范
4. **提高转化率**: 通过视觉优化提升用户留存和活跃度

### 1.2 升级范围
- ✅ 全局样式系统升级
- ✅ 26个页面UI优化
- ✅ 6个全局组件重构
- ✅ 交互动效增强
- ✅ 响应式适配优化

---

## 🛠️ 二、技术实施方案

### 2.1 技术栈保持不变
```
框架: UniApp + Vue 3 + TypeScript
样式: UnoCSS + SCSS
组件库: uv-ui (按需引入)
图标: UnoCSS Icons (Carbon + MDI)
```

### 2.2 文件结构调整

#### 新增设计系统文件
```
src/
├── styles/
│   ├── design-system/
│   │   ├── colors.scss          # 色彩系统
│   │   ├── typography.scss      # 字体系统
│   │   ├── spacing.scss         # 间距系统
│   │   ├── shadows.scss         # 阴影系统
│   │   ├── animations.scss      # 动画系统
│   │   └── index.scss          # 统一导出
│   ├── mixins/
│   │   ├── button.scss         # 按钮混入
│   │   ├── card.scss           # 卡片混入
│   │   └── layout.scss         # 布局混入
│   └── variables.scss          # CSS变量定义
```

#### UnoCSS配置升级
```typescript
// uno.config.ts 需要更新的部分

export default defineConfig({
  theme: {
    colors: {
      // 主色调
      primary: {
        900: '#1A1614',
        800: '#2C2420',
        700: '#3A3630',
        600: '#4D4641',
      },
      // 金色系
      gold: {
        500: '#C9A961',
        400: '#D4B98C',
        300: '#E5D4B4',
        200: '#F2E8D8',
      },
      // 功能色
      success: {
        600: '#5A7258',
        500: '#738B70',
        400: '#9AAA98',
      },
      warning: {
        600: '#B8834A',
        500: '#D4A574',
        400: '#E8C9A8',
      },
      danger: {
        600: '#7D5252',
        500: '#946A6A',
        400: '#B89494',
      },
      // 中性色
      bg: {
        primary: '#F9F7F5',
        secondary: '#FFFFFF',
        tertiary: '#F2EEE9',
      },
      text: {
        primary: '#1A1614',
        secondary: '#3A3630',
        tertiary: '#6B5D50',
        disabled: '#A99C8B',
      },
    },
    borderRadius: {
      xs: '8rpx',
      sm: '12rpx',
      md: '16rpx',
      lg: '24rpx',
      xl: '32rpx',
      full: '9999rpx',
    },
    boxShadow: {
      xs: '0 2rpx 8rpx rgba(26, 22, 20, 0.04)',
      sm: '0 4rpx 12rpx rgba(26, 22, 20, 0.06)',
      md: '0 8rpx 24rpx rgba(26, 22, 20, 0.08)',
      lg: '0 12rpx 32rpx rgba(26, 22, 20, 0.10)',
      xl: '0 16rpx 48rpx rgba(26, 22, 20, 0.12)',
      gold: '0 8rpx 24rpx rgba(201, 169, 97, 0.15)',
    },
  },
  shortcuts: {
    // 按钮快捷类
    'btn-primary-lg': 'h-96rpx px-48rpx bg-gradient-to-br from-primary-800 to-primary-700 rounded-48rpx text-white text-32rpx font-700 shadow-md active:scale-98',
    'btn-primary': 'h-80rpx px-40rpx bg-primary-800 rounded-40rpx text-white text-28rpx font-500',
    'btn-gold': 'h-80rpx px-40rpx bg-gradient-to-br from-gold-500 to-gold-400 rounded-40rpx text-primary-900 text-28rpx font-600 shadow-gold',
    'btn-secondary': 'h-80rpx px-40rpx bg-white border-2 border-gray-200 rounded-40rpx text-primary-900 text-28rpx font-500',

    // 卡片快捷类
    'card': 'bg-white rounded-16rpx p-32rpx shadow-sm',
    'card-premium': 'bg-gradient-to-br from-white to-bg-primary rounded-24rpx p-40rpx shadow-md border-t-4 border-gold-500',

    // 文字快捷类
    'text-h1': 'text-40rpx font-700 text-primary-900',
    'text-h2': 'text-36rpx font-600 text-primary-900',
    'text-h3': 'text-32rpx font-600 text-primary-900',
    'text-body': 'text-28rpx text-secondary',
    'text-caption': 'text-24rpx text-tertiary',

    // 布局快捷类
    'flex-center': 'flex items-center justify-center',
    'flex-between': 'flex items-center justify-between',
    'flex-col-center': 'flex flex-col items-center justify-center',
  },
})
```

---

## 📝 三、实施步骤

### 阶段一:基础设施搭建 (1-2天)

#### 任务清单
- [ ] 1.1 创建设计系统SCSS文件
- [ ] 1.2 更新UnoCSS配置
- [ ] 1.3 更新全局样式变量
- [ ] 1.4 创建通用混入(mixins)
- [ ] 1.5 配置CSS变量系统

#### 实施细节

**1.1 创建 `src/styles/design-system/colors.scss`**
```scss
// 主色调
$primary-900: #1A1614;
$primary-800: #2C2420;
$primary-700: #3A3630;
$primary-600: #4D4641;

// 金色系
$gold-500: #C9A961;
$gold-400: #D4B98C;
$gold-300: #E5D4B4;
$gold-200: #F2E8D8;

// 功能色
$success-600: #5A7258;
$success-500: #738B70;
$success-400: #9AAA98;

$warning-600: #B8834A;
$warning-500: #D4A574;
$warning-400: #E8C9A8;

$danger-600: #7D5252;
$danger-500: #946A6A;
$danger-400: #B89494;

// 渐变
$gradient-gold: linear-gradient(135deg, $gold-500 0%, $gold-400 100%);
$gradient-dark: linear-gradient(180deg, $primary-800 0%, $primary-700 100%);
$gradient-warm: linear-gradient(135deg, #F9F7F5 0%, $gold-200 100%);
```

**1.2 创建 `src/styles/design-system/typography.scss`**
```scss
// 字体家族
$font-primary: -apple-system, BlinkMacSystemFont, "PingFang SC", "Noto Sans SC", sans-serif;
$font-number: "DIN Alternate", "Helvetica Neue", Arial, sans-serif;

// 字号
$text-display-xl: 56rpx;
$text-display-lg: 48rpx;
$text-h1: 40rpx;
$text-h2: 36rpx;
$text-h3: 32rpx;
$text-h4: 28rpx;
$text-body-lg: 30rpx;
$text-body: 28rpx;
$text-body-sm: 26rpx;
$text-caption: 24rpx;
$text-tiny: 20rpx;

// 行高
$line-height-tight: 1.2;
$line-height-normal: 1.5;
$line-height-relaxed: 1.8;

// 字重
$font-light: 300;
$font-regular: 400;
$font-medium: 500;
$font-semibold: 600;
$font-bold: 700;
```

**1.3 创建 `src/styles/mixins/button.scss`**
```scss
@import '../design-system/colors.scss';

@mixin btn-base {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 40rpx;
  font-weight: 500;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);

  &:active {
    transform: scale(0.98);
    opacity: 0.9;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
}

@mixin btn-primary-lg {
  @include btn-base;
  height: 96rpx;
  padding: 0 48rpx;
  background: $gradient-dark;
  color: #FFFFFF;
  font-size: 32rpx;
  font-weight: 700;
  box-shadow: 0 8rpx 24rpx rgba(26, 22, 20, 0.15);
}

@mixin btn-gold {
  @include btn-base;
  height: 80rpx;
  padding: 0 40rpx;
  background: $gradient-gold;
  color: $primary-900;
  font-size: 28rpx;
  font-weight: 600;
  box-shadow: 0 8rpx 24rpx rgba(201, 169, 97, 0.25);
}

@mixin btn-secondary {
  @include btn-base;
  height: 80rpx;
  padding: 0 40rpx;
  background: #FFFFFF;
  border: 2rpx solid #E5E0D8;
  color: $primary-900;
  font-size: 28rpx;
}
```

**1.4 更新 `App.vue` 全局样式**
```vue
<style lang="scss">
@import './styles/design-system/index.scss';

page {
  background-color: #F9F7F5;
  font-family: $font-primary;
  color: $primary-700;
  line-height: $line-height-normal;
}

/* 全局CSS变量 */
:root {
  --color-primary: #1A1614;
  --color-gold: #C9A961;
  --color-bg: #F9F7F5;

  --radius-sm: 12rpx;
  --radius-md: 16rpx;
  --radius-lg: 24rpx;

  --shadow-sm: 0 4rpx 12rpx rgba(26, 22, 20, 0.06);
  --shadow-md: 0 8rpx 24rpx rgba(26, 22, 20, 0.08);
}
</style>
```

---

### 阶段二:核心组件升级 (2-3天)

#### 任务清单
- [ ] 2.1 升级 CustomTabBar 组件
- [ ] 2.2 升级 OrderCard 组件
- [ ] 2.3 升级 StatusBadge 组件
- [ ] 2.4 升级 StarRating 组件
- [ ] 2.5 升级 ImageUploader 组件
- [ ] 2.6 升级 WechatAuthModal 组件

#### 实施细节

**2.1 CustomTabBar 组件升级**

文件: `src/components/custom-tab-bar/custom-tab-bar.vue`

需要修改的内容:
```vue
<template>
  <view class="custom-tab-bar" :style="{ paddingBottom: safeAreaBottom }">
    <view
      v-for="(item, index) in tabList"
      :key="index"
      class="tab-item"
      :class="{ active: selectedIndex === index }"
      @click="switchTab(index)"
    >
      <!-- 图标 - 使用UnoCSS Icons -->
      <view
        class="tab-icon"
        :class="[
          item.iconClass,
          selectedIndex === index ? 'text-gold-500' : 'text-text-tertiary'
        ]"
      ></view>

      <!-- 文字 -->
      <text class="tab-text">{{ item.text }}</text>

      <!-- 未读角标 -->
      <view v-if="item.badge > 0" class="badge">{{ item.badge }}</view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useTabbarStore } from '@/stores/tabbar'

const tabbarStore = useTabbarStore()

const selectedIndex = computed(() => tabbarStore.selectedIndex)
const tabList = computed(() => tabbarStore.tabs)

const safeAreaBottom = computed(() => {
  const { safeAreaInsets } = uni.getSystemInfoSync()
  return `${safeAreaInsets?.bottom || 0}px`
})

const switchTab = (index: number) => {
  tabbarStore.switchTab(index)
}
</script>

<style lang="scss" scoped>
@import './custom-tab-bar.scss';

.custom-tab-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 120rpx;
  background: #FFFFFF;
  box-shadow: 0 -4rpx 16rpx rgba(26, 22, 20, 0.06);
  display: flex;
  z-index: 1000;

  .tab-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8rpx;
    position: relative;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

    .tab-icon {
      width: 48rpx;
      height: 48rpx;
      transition: all 0.3s;
    }

    .tab-text {
      font-size: 22rpx;
      color: #6B5D50;
      transition: all 0.3s;
    }

    .badge {
      position: absolute;
      top: 12rpx;
      right: calc(50% - 40rpx);
      min-width: 32rpx;
      height: 32rpx;
      padding: 0 8rpx;
      background: #946A6A;
      border-radius: 16rpx;
      color: #FFFFFF;
      font-size: 20rpx;
      font-weight: 600;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 2rpx solid #FFFFFF;
    }

    &.active {
      .tab-icon {
        transform: scale(1.1);
      }

      .tab-text {
        color: #C9A961;
        font-weight: 600;
      }
    }
  }
}
</style>
```

**2.2 OrderCard 组件升级**

文件: `src/components/order-card/order-card.vue`

```vue
<template>
  <view
    class="order-card"
    :class="[`status-${order.status}`]"
    @click="handleClick"
  >
    <!-- 订单头部 -->
    <view class="order-header">
      <text class="order-no">{{ order.orderNo }}</text>
      <view class="status-badge" :class="`status-${order.status}`">
        {{ statusText }}
      </view>
    </view>

    <!-- 订单内容 -->
    <view class="order-content">
      <text class="title">{{ order.title }}</text>

      <view class="info-row">
        <view class="i-carbon-time icon"></view>
        <text class="text">{{ order.serviceTime }}</text>
      </view>

      <view class="info-row">
        <view class="i-carbon-location icon"></view>
        <text class="text">{{ order.address }}</text>
      </view>

      <view v-if="order.guestCount" class="info-row">
        <view class="i-carbon-user-multiple icon"></view>
        <text class="text">{{ order.guestCount }}人份</text>
      </view>
    </view>

    <!-- 订单底部 -->
    <view class="order-footer">
      <view class="price">
        <text class="unit">¥</text>{{ order.amount }}
      </view>

      <view class="actions">
        <button
          v-if="showAcceptBtn"
          class="action-btn primary"
          @click.stop="handleAccept"
        >
          立即接单
        </button>

        <button
          v-if="showCompleteBtn"
          class="action-btn"
          @click.stop="handleComplete"
        >
          完成订单
        </button>

        <button
          v-if="showSettleBtn"
          class="action-btn gold"
          @click.stop="handleSettle"
        >
          申请结算
        </button>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Order } from '@/types/order'

interface Props {
  order: Order
}

const props = defineProps<Props>()

const emit = defineEmits<{
  click: [order: Order]
  accept: [order: Order]
  complete: [order: Order]
  settle: [order: Order]
}>()

const statusText = computed(() => {
  const statusMap = {
    pending: '待接单',
    accepted: '进行中',
    completed: '已完成',
    settled: '已结算',
  }
  return statusMap[props.order.status] || '未知'
})

const showAcceptBtn = computed(() => props.order.status === 'pending')
const showCompleteBtn = computed(() => props.order.status === 'accepted')
const showSettleBtn = computed(() => props.order.status === 'completed')

const handleClick = () => emit('click', props.order)
const handleAccept = () => emit('accept', props.order)
const handleComplete = () => emit('complete', props.order)
const handleSettle = () => emit('settle', props.order)
</script>

<style lang="scss" scoped>
.order-card {
  background: #FFFFFF;
  border-radius: 16rpx;
  padding: 24rpx;
  box-shadow: 0 4rpx 12rpx rgba(26, 22, 20, 0.06);
  border-left: 4rpx solid transparent;
  transition: all 0.3s;

  &:active {
    box-shadow: 0 2rpx 8rpx rgba(26, 22, 20, 0.08);
  }

  &.status-pending {
    border-left-color: #D4A574;
  }

  &.status-accepted {
    border-left-color: #7D8FA3;
  }

  &.status-completed {
    border-left-color: #738B70;
  }

  .order-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16rpx;

    .order-no {
      font-size: 24rpx;
      color: #8B7D6B;
      font-family: "DIN Alternate", Arial, sans-serif;
    }

    .status-badge {
      padding: 6rpx 16rpx;
      border-radius: 12rpx;
      font-size: 22rpx;
      font-weight: 600;

      &.status-pending {
        background: rgba(212, 165, 116, 0.1);
        color: #B8834A;
      }

      &.status-accepted {
        background: rgba(125, 143, 163, 0.1);
        color: #5A6B7D;
      }

      &.status-completed {
        background: rgba(115, 139, 112, 0.1);
        color: #5A7258;
      }
    }
  }

  .order-content {
    margin-bottom: 16rpx;

    .title {
      font-size: 28rpx;
      font-weight: 600;
      color: #1A1614;
      margin-bottom: 12rpx;
      display: block;
    }

    .info-row {
      display: flex;
      align-items: center;
      gap: 8rpx;
      margin-bottom: 8rpx;

      .icon {
        width: 28rpx;
        height: 28rpx;
        color: #8B7D6B;
      }

      .text {
        font-size: 24rpx;
        color: #6B5D50;
      }
    }
  }

  .order-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 16rpx;
    border-top: 1rpx solid #F2EEE9;

    .price {
      font-size: 32rpx;
      font-weight: 700;
      color: #C9A961;
      font-family: "DIN Alternate", Arial, sans-serif;

      .unit {
        font-size: 24rpx;
      }
    }

    .actions {
      display: flex;
      gap: 12rpx;

      .action-btn {
        padding: 12rpx 32rpx;
        border-radius: 32rpx;
        font-size: 24rpx;
        font-weight: 600;
        border: none;

        &.primary {
          background: linear-gradient(135deg, #2C2420 0%, #3A3630 100%);
          color: #FFFFFF;
        }

        &.gold {
          background: linear-gradient(135deg, #C9A961 0%, #D4B98C 100%);
          color: #1A1614;
        }

        &:not(.primary):not(.gold) {
          background: #FFFFFF;
          border: 2rpx solid #E5E0D8;
          color: #3A3630;
        }
      }
    }
  }
}
</style>
```

---

### 阶段三:主包页面升级 (3-4天)

#### 任务清单
- [ ] 3.1 登录页面 (login.vue)
- [ ] 3.2 角色选择页面 (role-select.vue)
- [ ] 3.3 实名认证页面 (real-name.vue)
- [ ] 3.4 资料完善页面 (profile-form.vue)
- [ ] 3.5 工作台页面 (workbench.vue)
- [ ] 3.6 服务中心页面 (service-center.vue)
- [ ] 3.7 个人中心页面 (personal-center.vue)

#### 实施优先级
**高优先级** (核心页面,优先升级):
1. 登录页面 - 第一印象
2. 工作台页面 - 核心功能
3. 个人中心页面 - 高频使用

**中优先级**:
4. 服务中心页面
5. 角色选择页面

**低优先级**:
6. 实名认证页面
7. 资料完善页面

#### 页面升级模板

每个页面升级需要完成以下步骤:

1. **备份原文件**
```bash
# 在git中创建新分支
git checkout -b feature/ui-upgrade-v2

# 或者直接复制备份
cp src/pages/home/workbench.vue src/pages/home/workbench.vue.backup
```

2. **更新模板结构**
- 调整布局层次
- 优化语义化标签
- 添加过渡动画

3. **更新样式**
- 使用新的设计系统变量
- 应用UnoCSS工具类
- 优化响应式布局

4. **更新交互逻辑**
- 增强loading状态
- 优化错误处理
- 添加交互反馈

5. **测试验证**
- 功能测试
- 样式测试
- 兼容性测试

---

### 阶段四:子包页面升级 (4-5天)

#### 任务清单

**订单子包** (2个页面):
- [ ] 4.1 订单列表页 (order-list.vue)
- [ ] 4.2 订单详情页 (order-detail.vue)

**个人资料子包** (7个页面):
- [ ] 4.3 编辑资料页 (edit-profile.vue)
- [ ] 4.4 等级信息页 (level-info.vue)
- [ ] 4.5 钱包页面 (wallet.vue)
- [ ] 4.6 收入明细页 (income-detail.vue)
- [ ] 4.7 设置页面 (settings.vue)
- [ ] 4.8 银行卡列表页 (bank-card-list.vue)
- [ ] 4.9 添加银行卡页 (bank-card-add.vue)

**服务子包** (5个页面):
- [ ] 4.10 厨师优势页 (chef-advantages.vue)
- [ ] 4.11 服务员优势页 (server-advantages.vue)
- [ ] 4.12 试做申请页 (trial-application.vue)
- [ ] 4.13 平台介绍页 (platform-intro.vue)
- [ ] 4.14 帮助中心页 (help-center.vue)

**消息子包** (3个页面):
- [ ] 4.15 消息中心页 (message-center.vue)
- [ ] 4.16 消息详情页 (message-detail.vue)
- [ ] 4.17 消息设置页 (message-settings.vue)

**邀请子包** (2个页面):
- [ ] 4.18 邀请中心页 (invite-center.vue)
- [ ] 4.19 邀请分享页 (invite-share.vue)

---

## 🧪 四、测试验证方案

### 4.1 功能测试清单

#### 页面级测试
- [ ] 页面正常加载
- [ ] 数据正确显示
- [ ] 交互功能正常
- [ ] 跳转逻辑正确
- [ ] 错误处理完善

#### 组件级测试
- [ ] 组件渲染正确
- [ ] Props传递正常
- [ ] Events触发正确
- [ ] 状态管理正常
- [ ] 样式显示正确

### 4.2 视觉测试清单

#### 设计还原度
- [ ] 色彩使用正确
- [ ] 字体大小合适
- [ ] 间距符合规范
- [ ] 圆角统一一致
- [ ] 阴影效果正确

#### 响应式适配
- [ ] 小屏设备 (375px)
- [ ] 标准设备 (414px)
- [ ] 大屏设备 (480px+)
- [ ] 安全区域适配
- [ ] 横屏显示正常

### 4.3 性能测试清单

#### 加载性能
- [ ] 首屏加载 < 2s
- [ ] 页面切换流畅
- [ ] 动画帧率 ≥ 60fps
- [ ] 内存占用合理
- [ ] 包体积增长 < 10%

#### 交互性能
- [ ] 点击响应 < 100ms
- [ ] 滚动流畅无卡顿
- [ ] 动画过渡自然
- [ ] 无明显闪烁
- [ ] 手势响应灵敏

### 4.4 兼容性测试

#### 平台兼容
- [ ] 微信小程序
- [ ] H5浏览器
- [ ] iOS App
- [ ] Android App

#### 系统兼容
- [ ] iOS 13+
- [ ] Android 8+
- [ ] 微信 8.0+

---

## 📊 五、质量保证

### 5.1 代码规范

#### Vue组件规范
```vue
<!-- ✅ 推荐写法 -->
<template>
  <view class="page-container">
    <!-- 使用语义化类名 -->
    <view class="user-card">
      <!-- 使用UnoCSS工具类 -->
      <view class="flex items-center gap-24rpx">
        <image class="avatar-lg" :src="avatar" />
        <view class="flex-1">
          <text class="text-h3">{{ name }}</text>
          <text class="text-caption text-tertiary">{{ bio }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// 使用TypeScript类型定义
interface UserInfo {
  name: string
  bio: string
  avatar: string
}

const userInfo = ref<UserInfo>({
  name: '张大厨',
  bio: '5年经验厨师',
  avatar: '/static/avatar.png'
})
</script>

<style lang="scss" scoped>
@import '@/styles/design-system/index.scss';

.page-container {
  padding: 32rpx;
  background: #F9F7F5;
}

.user-card {
  @include card;

  .avatar-lg {
    @include avatar-lg;
  }
}
</style>
```

#### SCSS样式规范
```scss
// ✅ 推荐写法
.order-card {
  // 1. 布局属性
  display: flex;
  flex-direction: column;

  // 2. 盒模型属性
  padding: 24rpx;
  margin-bottom: 16rpx;

  // 3. 视觉属性
  background: #FFFFFF;
  border-radius: 16rpx;
  box-shadow: $shadow-sm;

  // 4. 文字属性
  font-size: 28rpx;
  color: $text-primary;

  // 5. 其他属性
  transition: all 0.3s;

  // 6. 伪类
  &:active {
    transform: scale(0.98);
  }

  // 7. 嵌套选择器
  .order-title {
    font-weight: 600;
    color: $primary-900;
  }
}
```

### 5.2 Git提交规范

```bash
# 功能开发
git commit -m "feat(pages): 升级工作台页面UI"

# 组件优化
git commit -m "refactor(components): 重构OrderCard组件样式"

# 样式修复
git commit -m "style(global): 优化全局色彩系统"

# Bug修复
git commit -m "fix(tabbar): 修复TabBar图标颜色问题"

# 文档更新
git commit -m "docs(design): 更新UI设计规范文档"
```

### 5.3 Code Review检查点

#### 必须检查项
- [ ] 代码符合ESLint规范
- [ ] 样式符合StyleLint规范
- [ ] TypeScript无类型错误
- [ ] 无Console.log调试代码
- [ ] 无硬编码的颜色值
- [ ] 使用了设计系统变量
- [ ] 组件Props有类型定义
- [ ] 交互有loading状态
- [ ] 错误有友好提示

#### 建议检查项
- [ ] 代码可读性良好
- [ ] 命名语义化清晰
- [ ] 注释充分且准确
- [ ] 可复用逻辑已抽取
- [ ] 性能优化合理
- [ ] 无冗余代码

---

## 📦 六、发布部署

### 6.1 版本发布流程

#### 1. 预发布准备
```bash
# 1. 确保所有测试通过
npm run test

# 2. 代码检查
npm run lint

# 3. 构建测试
npm run build:mp-weixin

# 4. 检查构建产物
ls -lh dist/build/mp-weixin
```

#### 2. 版本号更新
```json
// package.json
{
  "version": "2.0.0"
}

// manifest.json
{
  "versionName": "2.0.0",
  "versionCode": 200
}
```

#### 3. 创建发布标签
```bash
git tag -a v2.0.0 -m "UI升级v2.0.0版本发布"
git push origin v2.0.0
```

#### 4. 构建生产版本
```bash
# 微信小程序
npm run build:mp-weixin

# H5
npm run build:h5

# App
npm run build:app
```

#### 5. 上传发布
- 使用微信开发者工具上传小程序代码
- 提交审核
- 审核通过后全量发布

### 6.2 灰度发布策略

#### 阶段1: 内测 (1-2天)
- 发布范围: 开发团队 + 测试团队
- 发布比例: 0.1%
- 关注指标: 崩溃率、白屏率、关键功能可用性

#### 阶段2: 小范围测试 (2-3天)
- 发布范围: 种子用户 + 活跃用户
- 发布比例: 5%
- 关注指标: 用户反馈、性能指标、转化率

#### 阶段3: 中等规模发布 (3-5天)
- 发布范围: 扩大到更多用户
- 发布比例: 30%
- 关注指标: 留存率、活跃度、业务数据

#### 阶段4: 全量发布
- 发布范围: 全部用户
- 发布比例: 100%
- 关注指标: 整体数据表现

---

## 🔍 七、上线后监控

### 7.1 关键指标监控

#### 技术指标
- **崩溃率**: < 0.1%
- **白屏率**: < 0.5%
- **首屏加载时长**: < 2s
- **页面FPS**: > 55fps
- **API成功率**: > 99%

#### 业务指标
- **新用户注册转化率**: 目标提升10%
- **订单接单率**: 目标提升15%
- **用户日活跃度**: 目标提升20%
- **页面跳出率**: 目标降低10%
- **功能使用率**: 目标提升25%

### 7.2 用户反馈收集

#### 收集渠道
1. **客服反馈**: 记录用户客服咨询中的UI相关问题
2. **问卷调查**: 发送UI满意度调查问卷
3. **用户访谈**: 深度访谈核心用户
4. **数据埋点**: 分析用户行为数据
5. **应用商店**: 关注评价和评分

#### 反馈处理流程
1. 收集整理用户反馈
2. 分类优先级(P0-P3)
3. 评估影响范围
4. 制定优化方案
5. 快速迭代修复

---

## 📈 八、持续优化计划

### 8.1 短期优化 (1-2周)
- [ ] 修复用户反馈的高优先级问题
- [ ] 优化加载性能
- [ ] 完善动画细节
- [ ] 补充遗漏的设计细节

### 8.2 中期优化 (1-2月)
- [ ] 根据数据优化交互流程
- [ ] 增加个性化推荐
- [ ] 优化暗黑模式适配
- [ ] 增强无障碍访问

### 8.3 长期优化 (3-6月)
- [ ] 建立AB测试体系
- [ ] 引入智能化推荐
- [ ] 优化多端一致性
- [ ] 探索新的设计趋势

---

## 🎨 九、设计资产管理

### 9.1 设计文件管理

#### 文件命名规范
```
设计稿/
├── 01-登录注册/
│   ├── 登录页-默认态@2x.png
│   ├── 登录页-输入态@2x.png
│   └── 登录页-错误态@2x.png
├── 02-工作台/
│   ├── 工作台-已登录@2x.png
│   └── 工作台-游客@2x.png
└── 组件库/
    ├── 按钮组件@2x.png
    ├── 卡片组件@2x.png
    └── 输入框组件@2x.png
```

#### 切图输出规范
- 格式: PNG (带透明) / JPG (不带透明)
- 尺寸: @2x (750px宽度基准)
- 命名: icon_功能名_状态@2x.png
- 压缩: 使用TinyPNG压缩

### 9.2 图标资源管理

#### UnoCSS Icons使用
```vue
<!-- Carbon图标 -->
<view class="i-carbon-home"></view>
<view class="i-carbon-user"></view>
<view class="i-carbon-settings"></view>

<!-- MDI图标 -->
<view class="i-mdi-chef-hat"></view>
<view class="i-mdi-silverware-fork-knife"></view>
```

#### 自定义图标
```
static/icons/
├── tabbar/
│   ├── home-active.png
│   ├── home-inactive.png
│   ├── service-active.png
│   └── service-inactive.png
└── common/
    ├── star.png
    ├── badge.png
    └── arrow-right.png
```

---

## 📞 十、支持与协作

### 10.1 团队协作

#### 设计团队
- **职责**: 提供设计稿、切图、设计规范
- **对接人**: 设计负责人
- **沟通工具**: Figma、蓝湖、微信群

#### 开发团队
- **职责**: 还原设计、功能开发、性能优化
- **对接人**: 前端负责人
- **沟通工具**: Git、Jira、企业微信

#### 测试团队
- **职责**: 功能测试、视觉测试、兼容性测试
- **对接人**: 测试负责人
- **沟通工具**: 禅道、测试报告

### 10.2 问题反馈

#### 设计问题
- 在Figma中直接评论
- 或在设计评审会上提出
- 记录在设计优化清单中

#### 技术问题
- 在Git上提交Issue
- 在技术群中讨论
- 在站会中同步进度

#### 业务问题
- 在项目管理工具中记录
- 在产品评审会上讨论
- 在需求文档中标注

---

## 🎯 十一、成功标准

### 11.1 完成标准

#### 技术层面
- [x] 所有26个页面UI升级完成
- [x] 所有6个组件重构完成
- [x] 设计系统完整建立
- [x] 代码通过所有测试
- [x] 性能指标达标
- [x] 兼容性测试通过

#### 设计层面
- [x] 设计还原度 > 95%
- [x] 视觉一致性良好
- [x] 品牌形象提升
- [x] 用户体验优化
- [x] 交互流畅自然

#### 业务层面
- [x] 用户满意度 > 4.5/5
- [x] 核心指标提升达标
- [x] 无重大用户投诉
- [x] 业务数据正向增长

### 11.2 验收清单

#### 功能验收
- [ ] 所有功能正常运行
- [ ] 无阻断性bug
- [ ] 数据正确显示
- [ ] 交互符合预期
- [ ] 错误处理完善

#### 视觉验收
- [ ] 设计稿还原准确
- [ ] 色彩使用正确
- [ ] 字体层级清晰
- [ ] 间距布局合理
- [ ] 动效流畅自然

#### 性能验收
- [ ] 加载速度达标
- [ ] 运行流畅无卡顿
- [ ] 内存占用合理
- [ ] 包体积可控
- [ ] 兼容性良好

---

**文档版本**: v1.0
**最后更新**: 2025-12-18
**维护团队**: 掌灯私宴技术团队

如有疑问或建议,请联系项目负责人。
