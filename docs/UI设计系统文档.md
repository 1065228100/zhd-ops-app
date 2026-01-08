# 掌灯私宴运营端小程序 - UI设计系统文档

## 📋 文档信息
- **项目名称**: 掌灯私宴运营端小程序
- **版本**: v2.0.0 (UI升级版)
- **设计理念**: 高端奢华 · 专业信赖 · 温暖人文
- **更新日期**: 2025-12-18
- **设计师**: Claude AI Design Team

---

## 🎨 一、设计理念与品牌定位

### 1.1 品牌核心价值
**掌灯私宴**作为高端私厨O2O服务平台,需要传达以下核心价值:
- **专业性**: 认证厨师、专业服务、品质保障
- **奢华感**: 高端定位、精致体验、尊贵服务
- **信赖感**: 透明流程、安全可靠、口碑保证
- **温度感**: 人文关怀、贴心服务、情感连接

### 1.2 设计风格定位
**新中式奢华 × 现代极简主义**

参考主流高端私厨应用的设计趋势,我们采用:
- **视觉风格**: 克制优雅的东方美学,现代简约的界面设计
- **色彩基调**: 大地色系 + 金色点缀,营造温暖高级感
- **排版风格**: 大留白、强层次、精致细节
- **交互方式**: 流畅自然、反馈及时、体验顺滑

---

## 🎨 二、视觉设计系统

### 2.1 色彩系统升级

#### 主色调 (Primary Colors)
```scss
// 品牌主色 - 墨玉黑 (升级版)
$primary-900: #1A1614;        // 深墨黑 - 高端标题、重要按钮
$primary-800: #2C2420;        // 标准墨黑 - 导航栏、卡片标题
$primary-700: #3A3630;        // 原主色 - 次要文字
$primary-600: #4D4641;        // 浅墨黑 - 辅助信息

// 品牌辅色 - 香槟金 (奢华点缀)
$accent-gold-500: #C9A961;    // 标准金 - 强调元素、等级标识
$accent-gold-400: #D4B98C;    // 浅金 - 图标高亮、装饰线条
$accent-gold-300: #E5D4B4;    // 淡金 - 背景渐变、悬浮状态
$accent-gold-200: #F2E8D8;    // 极淡金 - 卡片背景

// 茶褐系 (温暖辅助色)
$secondary-600: #6B5D50;      // 深茶褐 - 次要按钮
$secondary-500: #8B7D6B;      // 标准茶褐 - 辅助文字
$secondary-400: #A99C8B;      // 浅茶褐 - 提示信息
```

#### 功能色彩 (Functional Colors)
```scss
// 成功 - 竹青绿
$success-600: #5A7258;        // 深绿 - 已完成状态
$success-500: #738B70;        // 标准绿 - 成功提示
$success-400: #9AAA98;        // 浅绿 - 成功背景

// 警告 - 琥珀橙
$warning-600: #B8834A;        // 深橙 - 重要警告
$warning-500: #D4A574;        // 标准橙 - 待处理状态
$warning-400: #E8C9A8;        // 浅橙 - 警告背景

// 错误/危险 - 烟脂红
$danger-600: #7D5252;         // 深红 - 删除按钮
$danger-500: #946A6A;         // 标准红 - 错误提示
$danger-400: #B89494;         // 浅红 - 错误背景

// 信息 - 青灰蓝
$info-600: #5A6B7D;           // 深蓝灰 - 信息标题
$info-500: #7D8FA3;           // 标准蓝灰 - 信息提示
$info-400: #A8B5C4;           // 浅蓝灰 - 信息背景
```

#### 中性色系 (Neutral Colors)
```scss
// 背景色
$bg-primary: #F9F7F5;         // 页面主背景 - 月光白
$bg-secondary: #FFFFFF;       // 卡片背景 - 纯白
$bg-tertiary: #F2EEE9;        // 次要区域背景
$bg-overlay: rgba(26, 22, 20, 0.6);  // 遮罩层

// 文字色
$text-primary: #1A1614;       // 主标题、重要文字
$text-secondary: #3A3630;     // 正文、次要标题
$text-tertiary: #6B5D50;      // 辅助信息、提示文字
$text-disabled: #A99C8B;      // 禁用状态文字
$text-inverse: #FFFFFF;       // 深色背景上的文字

// 边框色
$border-light: #E5E0D8;       // 浅色边框
$border-medium: #D4CEC3;      // 标准边框
$border-dark: #B8AFA0;        // 深色边框
```

#### 渐变色系 (Gradients)
```scss
// 金色渐变 - 用于高级会员、特权标识
$gradient-gold: linear-gradient(135deg, #C9A961 0%, #D4B98C 50%, #E5D4B4 100%);

// 墨色渐变 - 用于卡片背景、导航栏
$gradient-dark: linear-gradient(180deg, #2C2420 0%, #3A3630 100%);

// 暖色渐变 - 用于收入卡片、数据展示
$gradient-warm: linear-gradient(135deg, #F9F7F5 0%, #F2E8D8 100%);

// 青灰渐变 - 用于信息卡片
$gradient-info: linear-gradient(135deg, #F9F7F5 0%, #E8EDF2 100%);
```

### 2.2 字体系统

#### 字体家族
```scss
// 主字体 - 苹方/思源黑体
$font-primary: -apple-system, BlinkMacSystemFont, "PingFang SC", "Noto Sans SC",
               "Microsoft YaHei", sans-serif;

// 数字字体 - DIN/Arial
$font-number: "DIN Alternate", "Helvetica Neue", Arial, sans-serif;

// 艺术字体 - 用于品牌标题
$font-display: "PingFang SC", "Noto Serif SC", serif;
```

#### 字号系统 (rpx单位)
```scss
// 展示级标题
$text-display-xl: 56rpx;      // 重大活动标题
$text-display-lg: 48rpx;      // 页面主标题

// 标题
$text-h1: 40rpx;              // 一级标题
$text-h2: 36rpx;              // 二级标题
$text-h3: 32rpx;              // 三级标题
$text-h4: 28rpx;              // 四级标题

// 正文
$text-body-lg: 30rpx;         // 大号正文
$text-body: 28rpx;            // 标准正文
$text-body-sm: 26rpx;         // 小号正文

// 辅助文字
$text-caption: 24rpx;         // 说明文字
$text-tiny: 20rpx;            // 极小文字(时间戳等)
```

#### 行高系统
```scss
$line-height-tight: 1.2;      // 标题行高
$line-height-normal: 1.5;     // 正文行高
$line-height-relaxed: 1.8;    // 舒适行高
$line-height-loose: 2.0;      // 宽松行高
```

#### 字重系统
```scss
$font-light: 300;             // 细体
$font-regular: 400;           // 常规
$font-medium: 500;            // 中等
$font-semibold: 600;          // 半粗
$font-bold: 700;              // 粗体
```

### 2.3 间距系统

#### 基础间距单位 (8rpx栅格系统)
```scss
$spacing-0: 0rpx;
$spacing-1: 8rpx;             // 极小间距
$spacing-2: 16rpx;            // 小间距
$spacing-3: 24rpx;            // 标准间距
$spacing-4: 32rpx;            // 中等间距
$spacing-5: 40rpx;            // 大间距
$spacing-6: 48rpx;            // 超大间距
$spacing-8: 64rpx;            // 特大间距
$spacing-10: 80rpx;           // 巨大间距
$spacing-12: 96rpx;           // 页面级间距
$spacing-16: 128rpx;          // 分区间距
```

#### 页面布局间距
```scss
$page-padding-x: 32rpx;       // 页面左右内边距
$page-padding-top: 24rpx;     // 页面顶部内边距
$section-gap: 24rpx;          // 区块间距
$card-gap: 16rpx;             // 卡片间距
```

### 2.4 圆角系统

```scss
$radius-none: 0rpx;           // 无圆角
$radius-xs: 8rpx;             // 极小圆角 - 标签、徽章
$radius-sm: 12rpx;            // 小圆角 - 按钮、输入框
$radius-md: 16rpx;            // 标准圆角 - 卡片
$radius-lg: 24rpx;            // 大圆角 - 大型卡片
$radius-xl: 32rpx;            // 超大圆角 - 特殊卡片
$radius-full: 9999rpx;        // 全圆角 - 头像、圆形按钮
```

### 2.5 阴影系统

```scss
// 卡片阴影
$shadow-xs: 0 2rpx 8rpx rgba(26, 22, 20, 0.04);    // 极浅阴影
$shadow-sm: 0 4rpx 12rpx rgba(26, 22, 20, 0.06);   // 浅阴影
$shadow-md: 0 8rpx 24rpx rgba(26, 22, 20, 0.08);   // 标准阴影
$shadow-lg: 0 12rpx 32rpx rgba(26, 22, 20, 0.10);  // 深阴影
$shadow-xl: 0 16rpx 48rpx rgba(26, 22, 20, 0.12);  // 超深阴影

// 特殊阴影
$shadow-gold: 0 8rpx 24rpx rgba(201, 169, 97, 0.15);  // 金色阴影
$shadow-inner: inset 0 2rpx 4rpx rgba(26, 22, 20, 0.06);  // 内阴影
```

### 2.6 图标系统

#### 图标尺寸
```scss
$icon-xs: 32rpx;              // 极小图标
$icon-sm: 40rpx;              // 小图标
$icon-md: 48rpx;              // 标准图标
$icon-lg: 64rpx;              // 大图标
$icon-xl: 80rpx;              // 超大图标
$icon-2xl: 96rpx;             // 特大图标
```

#### 图标使用规范
- **单色图标**: 使用UnoCSS Icons (Carbon/MDI集合)
- **彩色图标**: 使用SVG或PNG格式
- **TabBar图标**: 48x48rpx,选中态使用金色($accent-gold-500)
- **功能图标**: 标准40rpx,重要功能48rpx

---

## 🧩 三、组件设计规范

### 3.1 按钮组件 (Button)

#### 主要按钮 (Primary)
```scss
// 大型按钮 - 用于关键操作
.btn-primary-lg {
  height: 96rpx;
  padding: 0 48rpx;
  background: linear-gradient(135deg, #2C2420 0%, #3A3630 100%);
  border-radius: 48rpx;
  color: #FFFFFF;
  font-size: 32rpx;
  font-weight: 600;
  box-shadow: 0 8rpx 24rpx rgba(26, 22, 20, 0.15);

  &:active {
    transform: scale(0.98);
    box-shadow: 0 4rpx 12rpx rgba(26, 22, 20, 0.2);
  }
}

// 标准按钮
.btn-primary {
  height: 80rpx;
  padding: 0 40rpx;
  background: $primary-800;
  border-radius: 40rpx;
  color: #FFFFFF;
  font-size: 28rpx;
  font-weight: 500;
}

// 小型按钮
.btn-primary-sm {
  height: 64rpx;
  padding: 0 32rpx;
  background: $primary-800;
  border-radius: 32rpx;
  color: #FFFFFF;
  font-size: 26rpx;
  font-weight: 500;
}
```

#### 金色按钮 (Gold) - 高级操作
```scss
.btn-gold {
  height: 80rpx;
  padding: 0 40rpx;
  background: linear-gradient(135deg, #C9A961 0%, #D4B98C 100%);
  border-radius: 40rpx;
  color: #1A1614;
  font-size: 28rpx;
  font-weight: 600;
  box-shadow: 0 8rpx 24rpx rgba(201, 169, 97, 0.25);
}
```

#### 次要按钮 (Secondary)
```scss
.btn-secondary {
  height: 80rpx;
  padding: 0 40rpx;
  background: #FFFFFF;
  border: 2rpx solid $border-medium;
  border-radius: 40rpx;
  color: $text-primary;
  font-size: 28rpx;
  font-weight: 500;
}
```

#### 文字按钮 (Text)
```scss
.btn-text {
  height: 64rpx;
  padding: 0 24rpx;
  background: transparent;
  color: $text-secondary;
  font-size: 28rpx;

  &.gold {
    color: $accent-gold-500;
  }
}
```

### 3.2 卡片组件 (Card)

#### 标准卡片
```scss
.card {
  background: #FFFFFF;
  border-radius: 16rpx;
  padding: 32rpx;
  box-shadow: 0 4rpx 12rpx rgba(26, 22, 20, 0.06);

  &:active {
    box-shadow: 0 2rpx 8rpx rgba(26, 22, 20, 0.08);
  }
}
```

#### 高级卡片 (带金色装饰)
```scss
.card-premium {
  background: linear-gradient(135deg, #FFFFFF 0%, #F9F7F5 100%);
  border-radius: 24rpx;
  padding: 40rpx;
  box-shadow: 0 8rpx 24rpx rgba(26, 22, 20, 0.08);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 4rpx;
    background: linear-gradient(90deg, #C9A961 0%, #D4B98C 100%);
  }
}
```

#### 订单卡片
```scss
.order-card {
  background: #FFFFFF;
  border-radius: 16rpx;
  padding: 24rpx;
  box-shadow: 0 4rpx 12rpx rgba(26, 22, 20, 0.06);
  border-left: 4rpx solid transparent;

  &.pending {
    border-left-color: $warning-500;
  }

  &.accepted {
    border-left-color: $info-500;
  }

  &.completed {
    border-left-color: $success-500;
  }
}
```

### 3.3 输入框组件 (Input)

```scss
.input-field {
  height: 88rpx;
  padding: 0 32rpx;
  background: #FFFFFF;
  border: 2rpx solid $border-light;
  border-radius: 16rpx;
  font-size: 28rpx;
  color: $text-primary;

  &:focus {
    border-color: $accent-gold-500;
    box-shadow: 0 0 0 4rpx rgba(201, 169, 97, 0.1);
  }

  &::placeholder {
    color: $text-disabled;
  }
}
```

### 3.4 标签/徽章组件 (Badge/Tag)

#### 状态标签
```scss
.badge {
  display: inline-flex;
  align-items: center;
  height: 48rpx;
  padding: 0 16rpx;
  border-radius: 24rpx;
  font-size: 24rpx;
  font-weight: 500;

  &.success {
    background: rgba(115, 139, 112, 0.1);
    color: $success-600;
  }

  &.warning {
    background: rgba(212, 165, 116, 0.1);
    color: $warning-600;
  }

  &.danger {
    background: rgba(148, 106, 106, 0.1);
    color: $danger-600;
  }

  &.gold {
    background: rgba(201, 169, 97, 0.15);
    color: $accent-gold-500;
    font-weight: 600;
  }
}
```

#### 等级标签
```scss
.level-badge {
  display: inline-flex;
  align-items: center;
  height: 56rpx;
  padding: 0 20rpx;
  background: linear-gradient(135deg, #C9A961 0%, #D4B98C 100%);
  border-radius: 28rpx;
  color: #1A1614;
  font-size: 24rpx;
  font-weight: 600;
  box-shadow: 0 4rpx 12rpx rgba(201, 169, 97, 0.2);
}
```

### 3.5 头像组件 (Avatar)

```scss
.avatar {
  border-radius: 50%;
  overflow: hidden;
  background: $bg-tertiary;

  &.sm {
    width: 64rpx;
    height: 64rpx;
  }

  &.md {
    width: 96rpx;
    height: 96rpx;
  }

  &.lg {
    width: 128rpx;
    height: 128rpx;
    border: 4rpx solid #FFFFFF;
    box-shadow: 0 4rpx 12rpx rgba(26, 22, 20, 0.1);
  }

  &.xl {
    width: 160rpx;
    height: 160rpx;
    border: 4rpx solid #FFFFFF;
    box-shadow: 0 8rpx 24rpx rgba(26, 22, 20, 0.12);
  }
}
```

### 3.6 分割线 (Divider)

```scss
.divider {
  height: 1rpx;
  background: $border-light;

  &.dashed {
    border-top: 1rpx dashed $border-medium;
    background: transparent;
  }

  &.gold {
    background: linear-gradient(90deg,
      transparent 0%,
      $accent-gold-400 50%,
      transparent 100%
    );
  }
}
```

---

## 📱 四、页面布局规范

### 4.1 通用页面结构

```
┌─────────────────────────────┐
│   导航栏 (NavigationBar)     │ 88rpx高度
├─────────────────────────────┤
│                             │
│   页面内容区                 │
│   (padding: 32rpx)          │
│                             │
│   - 顶部信息卡片              │
│   - 功能区块                 │
│   - 列表内容                 │
│                             │
├─────────────────────────────┤
│   底部导航栏 (TabBar)        │ 120rpx高度
└─────────────────────────────┘
```

### 4.2 导航栏设计

```scss
.navigation-bar {
  height: 88rpx;
  padding: 0 32rpx;
  background: linear-gradient(180deg, #2C2420 0%, #3A3630 100%);
  display: flex;
  align-items: center;
  justify-content: space-between;

  .nav-title {
    color: #FFFFFF;
    font-size: 36rpx;
    font-weight: 600;
  }

  .nav-icon {
    width: 48rpx;
    height: 48rpx;
    color: #FFFFFF;
  }
}
```

### 4.3 TabBar底部导航栏

```scss
.custom-tab-bar {
  height: 120rpx;
  background: #FFFFFF;
  box-shadow: 0 -4rpx 16rpx rgba(26, 22, 20, 0.06);
  display: flex;
  padding-bottom: env(safe-area-inset-bottom);

  .tab-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8rpx;

    .tab-icon {
      width: 48rpx;
      height: 48rpx;
      color: $text-tertiary;
      transition: all 0.3s;
    }

    .tab-text {
      font-size: 22rpx;
      color: $text-tertiary;
      transition: all 0.3s;
    }

    &.active {
      .tab-icon {
        color: $accent-gold-500;
        transform: scale(1.1);
      }

      .tab-text {
        color: $accent-gold-500;
        font-weight: 600;
      }
    }
  }
}
```

---

## 🎭 五、交互动效规范

### 5.1 动画时长

```scss
$duration-instant: 150ms;     // 即时反馈
$duration-fast: 200ms;        // 快速过渡
$duration-normal: 300ms;      // 标准动画
$duration-slow: 500ms;        // 慢速动画
$duration-slower: 800ms;      // 特殊效果
```

### 5.2 缓动函数

```scss
$ease-in: cubic-bezier(0.4, 0, 1, 1);
$ease-out: cubic-bezier(0, 0, 0.2, 1);
$ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
$ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
```

### 5.3 常用动效

#### 按钮点击反馈
```scss
.btn {
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);

  &:active {
    transform: scale(0.98);
    opacity: 0.9;
  }
}
```

#### 卡片hover效果
```scss
.card {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    transform: translateY(-4rpx);
    box-shadow: 0 12rpx 32rpx rgba(26, 22, 20, 0.10);
  }
}
```

#### 页面切换动画
```scss
// 淡入淡出
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

// 滑动进入
.slide-enter-active, .slide-leave-active {
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
.slide-enter-from {
  transform: translateX(100%);
}
.slide-leave-to {
  transform: translateX(-100%);
}
```

---

## 📐 六、响应式设计规范

### 6.1 屏幕适配

```scss
// 小屏设备 (< 375px)
@media screen and (max-width: 375px) {
  .page {
    padding: 24rpx;
  }

  .card {
    padding: 24rpx;
  }
}

// 大屏设备 (> 414px)
@media screen and (min-width: 414px) {
  .container {
    max-width: 750rpx;
    margin: 0 auto;
  }
}
```

### 6.2 安全区域适配

```scss
.bottom-bar {
  padding-bottom: calc(32rpx + env(safe-area-inset-bottom));
}

.fixed-button {
  bottom: calc(32rpx + env(safe-area-inset-bottom));
}
```

---

## 🎯 七、设计原则与最佳实践

### 7.1 视觉层次
1. **主要信息**: 使用深色($text-primary)、大字号($text-h2以上)、粗字重(600+)
2. **次要信息**: 使用中性色($text-secondary)、标准字号($text-body)、常规字重(400-500)
3. **辅助信息**: 使用浅色($text-tertiary)、小字号($text-caption)、细字重(400)

### 7.2 留白原则
- **卡片内边距**: 至少32rpx
- **元素间距**: 标准24rpx,紧凑16rpx,宽松32rpx
- **页面边距**: 左右32rpx,上下24rpx
- **区块间距**: 至少24rpx,建议32-48rpx

### 7.3 对齐方式
- **文字对齐**: 统一左对齐,数字右对齐
- **图标对齐**: 与文字基线对齐或居中对齐
- **卡片布局**: 使用栅格系统,保持视觉对齐

### 7.4 一致性原则
- **组件复用**: 相同功能使用相同组件
- **交互一致**: 相同操作保持一致的交互方式
- **视觉统一**: 颜色、字体、间距保持统一标准

### 7.5 无障碍设计
- **颜色对比度**: 文字与背景对比度≥4.5:1
- **触摸区域**: 最小44rpx × 44rpx
- **错误提示**: 不仅依赖颜色,配合图标和文字
- **加载状态**: 提供明确的加载反馈

---

## 📚 八、设计参考资源

本设计系统参考了以下主流私厨应用和设计平台:

### 设计灵感来源
- [Chef App Designs - Dribbble](https://dribbble.com/tags/chef-app)
- [Best Cooking App Designs 2025 - DesignRush](https://www.designrush.com/best-designs/apps/cooking)
- [Chef App UI Projects - Behance](https://www.behance.net/search/projects/chef%20app%20ui)
- [Best Luxury App Designs 2025 - DesignRush](https://www.designrush.com/best-designs/apps/luxury)

### 设计趋势
- 大留白、强层次的现代极简风格
- 大地色系 + 金色点缀营造高端感
- 大字号、粗字重强化视觉冲击力
- 流畅的微动效提升交互体验
- 卡片化设计提升信息可读性

---

## 📝 九、版本更新记录

### v2.0.0 (2025-12-18)
- 全新设计系统建立
- 升级色彩系统,新增香槟金辅色
- 优化字体层级,增强视觉层次
- 重新设计组件库,提升高端感
- 制定完整的设计规范和最佳实践

---

**文档维护**: 本文档将随设计系统迭代持续更新
**反馈渠道**: 如有设计建议,请联系设计团队
