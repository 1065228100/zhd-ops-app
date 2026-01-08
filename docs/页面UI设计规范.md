# 掌灯私宴运营端 - 页面UI设计规范

## 📋 文档说明
本文档详细定义了掌灯私宴运营端小程序各个页面的UI设计规范,包括布局、组件、交互和视觉细节。

---

## 📱 一、主包页面设计 (7个页面)

### 1.1 登录页面 (pages/auth/login.vue)

#### 设计目标
营造专业、可信赖的第一印象,简洁高效的登录流程

#### 页面布局
```
┌─────────────────────────────────┐
│                                 │
│       [品牌Logo 160x160rpx]      │ 顶部留白128rpx
│                                 │
│         掌灯私宴                 │ 48rpx,粗体
│      高端私厨服务平台             │ 26rpx,次要色
│                                 │
│  ┌─────────────────────────┐   │
│  │ 📱 +86 手机号码输入框    │   │ 88rpx高
│  └─────────────────────────┘   │
│                                 │
│  ┌─────────────────────────┐   │
│  │ 🔐 验证码    [获取验证码] │   │ 88rpx高
│  └─────────────────────────┘   │
│                                 │
│  ┌─────────────────────────┐   │
│  │      立即登录            │   │ 96rpx高,金色渐变
│  └─────────────────────────┘   │
│                                 │
│  □ 我已阅读并同意《用户协议》   │ 24rpx,浅色
│     和《隐私政策》              │
│                                 │
└─────────────────────────────────┘
```

#### 视觉规范
**背景**:
```scss
background: linear-gradient(180deg, #F9F7F5 0%, #FFFFFF 60%);
```

**Logo区域**:
```scss
.logo-container {
  padding-top: 128rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24rpx;

  .logo {
    width: 160rpx;
    height: 160rpx;
    border-radius: 32rpx;
    box-shadow: 0 8rpx 24rpx rgba(201, 169, 97, 0.2);
  }

  .brand-name {
    font-size: 48rpx;
    font-weight: 700;
    color: #1A1614;
    letter-spacing: 4rpx;
  }

  .slogan {
    font-size: 26rpx;
    color: #6B5D50;
  }
}
```

**输入区域**:
```scss
.input-section {
  padding: 80rpx 32rpx 48rpx;

  .input-wrapper {
    margin-bottom: 24rpx;

    .input {
      height: 88rpx;
      padding: 0 32rpx;
      background: #FFFFFF;
      border: 2rpx solid #E5E0D8;
      border-radius: 16rpx;
      font-size: 28rpx;

      &:focus {
        border-color: #C9A961;
        box-shadow: 0 0 0 4rpx rgba(201, 169, 97, 0.1);
      }
    }
  }

  .code-input-wrapper {
    position: relative;

    .get-code-btn {
      position: absolute;
      right: 16rpx;
      top: 50%;
      transform: translateY(-50%);
      padding: 12rpx 24rpx;
      background: linear-gradient(135deg, #C9A961 0%, #D4B98C 100%);
      border-radius: 32rpx;
      color: #1A1614;
      font-size: 24rpx;
      font-weight: 600;
    }
  }
}
```

**登录按钮**:
```scss
.login-btn {
  height: 96rpx;
  margin: 0 32rpx 32rpx;
  background: linear-gradient(135deg, #C9A961 0%, #D4B98C 100%);
  border-radius: 48rpx;
  color: #1A1614;
  font-size: 32rpx;
  font-weight: 700;
  box-shadow: 0 8rpx 24rpx rgba(201, 169, 97, 0.3);

  &:active {
    transform: scale(0.98);
  }

  &:disabled {
    background: #E5E0D8;
    color: #A99C8B;
    box-shadow: none;
  }
}
```

**协议复选框**:
```scss
.agreement {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12rpx;
  padding: 0 32rpx;

  .checkbox {
    width: 32rpx;
    height: 32rpx;
  }

  .text {
    font-size: 24rpx;
    color: #6B5D50;

    .link {
      color: #C9A961;
      text-decoration: underline;
    }
  }
}
```

#### 交互说明
1. **手机号输入**: 自动格式化为"134 8888 8888"格式
2. **验证码倒计时**: 60秒倒计时,灰色不可点击状态
3. **登录按钮**: 手机号和验证码填写完整且同意协议后才可点击
4. **错误提示**: Toast提示,3秒自动消失
5. **加载状态**: 按钮显示loading图标,防止重复提交

---

### 1.2 角色选择页面 (pages/auth/role-select.vue)

#### 设计目标
清晰的角色区分,帮助用户快速选择合适的身份

#### 页面布局
```
┌─────────────────────────────────┐
│   ← 返回                        │
│                                 │
│       选择您的服务角色           │ 40rpx,居中
│                                 │
│  ┌─────────────────────────┐   │
│  │                         │   │
│  │       👨‍🍳 厨师图标       │   │ 120rpx
│  │                         │   │
│  │         私厨             │   │ 36rpx,粗体
│  │                         │   │
│  │   提供专业烹饪服务        │   │ 26rpx
│  │   收益高 · 时间自由       │   │ 24rpx,金色
│  │                         │   │
│  └─────────────────────────┘   │ 高级卡片样式
│                                 │
│  ┌─────────────────────────┐   │
│  │                         │   │
│  │       🧑‍💼 服务员图标      │   │ 120rpx
│  │                         │   │
│  │        服务员            │   │ 36rpx,粗体
│  │                         │   │
│  │   提供优质餐饮服务        │   │ 26rpx
│  │   灵活接单 · 稳定收入     │   │ 24rpx,金色
│  │                         │   │
│  └─────────────────────────┘   │ 高级卡片样式
│                                 │
└─────────────────────────────────┘
```

#### 视觉规范
**导航栏**:
```scss
.nav-bar {
  height: 88rpx;
  padding: 0 32rpx;
  background: #FFFFFF;

  .back-btn {
    width: 48rpx;
    height: 48rpx;
    color: #1A1614;
  }
}
```

**页面标题**:
```scss
.page-title {
  padding: 48rpx 32rpx 64rpx;
  text-align: center;

  .title {
    font-size: 40rpx;
    font-weight: 700;
    color: #1A1614;
  }

  .subtitle {
    margin-top: 16rpx;
    font-size: 26rpx;
    color: #6B5D50;
  }
}
```

**角色卡片**:
```scss
.role-card {
  margin: 0 32rpx 32rpx;
  padding: 48rpx 32rpx;
  background: linear-gradient(135deg, #FFFFFF 0%, #F9F7F5 100%);
  border-radius: 24rpx;
  box-shadow: 0 8rpx 24rpx rgba(26, 22, 20, 0.08);
  position: relative;
  overflow: hidden;
  transition: all 0.3s;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 4rpx;
    background: linear-gradient(90deg, #C9A961 0%, #D4B98C 100%);
  }

  &:active {
    transform: scale(0.98);
    box-shadow: 0 4rpx 16rpx rgba(26, 22, 20, 0.12);
  }

  .icon-wrapper {
    display: flex;
    justify-content: center;
    margin-bottom: 24rpx;

    .icon {
      width: 120rpx;
      height: 120rpx;
    }
  }

  .role-name {
    text-align: center;
    font-size: 36rpx;
    font-weight: 700;
    color: #1A1614;
    margin-bottom: 16rpx;
  }

  .role-desc {
    text-align: center;
    font-size: 26rpx;
    color: #6B5D50;
    margin-bottom: 16rpx;
  }

  .role-tags {
    display: flex;
    justify-content: center;
    gap: 16rpx;

    .tag {
      padding: 8rpx 16rpx;
      background: rgba(201, 169, 97, 0.1);
      border-radius: 16rpx;
      font-size: 24rpx;
      color: #C9A961;
      font-weight: 600;
    }
  }
}
```

#### 交互说明
1. **卡片hover**: 轻微缩放和阴影变化
2. **点击反馈**: 0.98倍缩放
3. **选择后**: 跳转至实名认证页面
4. **角色锁定**: 选择后不可更改(需要提示)

---

### 1.3 实名认证页面 (pages/auth/real-name.vue)

#### 设计目标
专业可信的认证流程,清晰的步骤指引

#### 页面布局
```
┌─────────────────────────────────┐
│   ← 实名认证                    │
│                                 │
│   ●━━━━━━○━━━━━━○               │ 步骤指示器
│   身份认证  完善资料  完成        │
│                                 │
│  ┌─────────────────────────┐   │
│  │                         │   │
│  │    请上传身份证正面       │   │
│  │                         │   │
│  │    ┌─────────────┐      │   │
│  │    │   📷 拍摄    │      │   │ OCR识别区
│  │    │   或上传     │      │   │
│  │    └─────────────┘      │   │
│  │                         │   │
│  │  · 请确保证件清晰完整     │   │
│  │  · 支持自动识别信息       │   │
│  │                         │   │
│  └─────────────────────────┘   │
│                                 │
│  ┌─────────────────────────┐   │
│  │ 姓名: [自动识别]         │   │
│  └─────────────────────────┘   │
│                                 │
│  ┌─────────────────────────┐   │
│  │ 身份证号: [自动识别]     │   │
│  └─────────────────────────┘   │
│                                 │
│  ┌─────────────────────────┐   │
│  │      提交认证            │   │ 金色大按钮
│  └─────────────────────────┘   │
│                                 │
└─────────────────────────────────┘
```

#### 视觉规范
**步骤指示器**:
```scss
.steps {
  padding: 32rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;

  .step {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12rpx;
    position: relative;

    .step-circle {
      width: 48rpx;
      height: 48rpx;
      border-radius: 50%;
      background: #E5E0D8;
      border: 2rpx solid #D4CEC3;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #A99C8B;
      font-size: 24rpx;
      font-weight: 600;
      z-index: 2;
    }

    &.active .step-circle {
      background: linear-gradient(135deg, #C9A961 0%, #D4B98C 100%);
      border-color: #C9A961;
      color: #1A1614;
      box-shadow: 0 4rpx 12rpx rgba(201, 169, 97, 0.3);
    }

    &.completed .step-circle {
      background: #738B70;
      border-color: #738B70;
      color: #FFFFFF;
    }

    .step-text {
      font-size: 24rpx;
      color: #A99C8B;
    }

    &.active .step-text {
      color: #C9A961;
      font-weight: 600;
    }

    &:not(:last-child)::after {
      content: '';
      position: absolute;
      top: 24rpx;
      left: calc(50% + 24rpx);
      width: calc(100% - 48rpx);
      height: 2rpx;
      background: #E5E0D8;
      z-index: 1;
    }

    &.completed:not(:last-child)::after {
      background: linear-gradient(90deg, #738B70 0%, #C9A961 100%);
    }
  }
}
```

**上传区域**:
```scss
.upload-section {
  margin: 32rpx;
  padding: 40rpx;
  background: #FFFFFF;
  border-radius: 16rpx;
  box-shadow: 0 4rpx 12rpx rgba(26, 22, 20, 0.06);

  .upload-title {
    text-align: center;
    font-size: 28rpx;
    font-weight: 600;
    color: #1A1614;
    margin-bottom: 32rpx;
  }

  .upload-area {
    width: 100%;
    height: 360rpx;
    background: #F9F7F5;
    border: 2rpx dashed #D4CEC3;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 16rpx;
    transition: all 0.3s;

    &:active {
      background: #F2EEE9;
      border-color: #C9A961;
    }

    .camera-icon {
      width: 96rpx;
      height: 96rpx;
      color: #C9A961;
    }

    .upload-text {
      font-size: 28rpx;
      color: #3A3630;
      font-weight: 500;
    }
  }

  .upload-tips {
    margin-top: 24rpx;
    padding-left: 24rpx;

    .tip {
      font-size: 24rpx;
      color: #8B7D6B;
      line-height: 1.8;

      &::before {
        content: '·';
        margin-right: 8rpx;
      }
    }
  }
}
```

**信息填写区**:
```scss
.form-section {
  padding: 0 32rpx;

  .form-item {
    margin-bottom: 24rpx;

    .label {
      font-size: 26rpx;
      color: #3A3630;
      margin-bottom: 12rpx;
      font-weight: 500;
    }

    .input {
      height: 88rpx;
      padding: 0 32rpx;
      background: #FFFFFF;
      border: 2rpx solid #E5E0D8;
      border-radius: 16rpx;
      font-size: 28rpx;

      &:disabled {
        background: #F9F7F5;
        color: #6B5D50;
      }
    }
  }
}
```

#### 交互说明
1. **OCR识别**: 上传身份证后自动识别姓名和身份证号
2. **识别加载**: 显示"识别中..."提示,带loading动画
3. **识别失败**: 可手动输入,提示"自动识别失败,请手动输入"
4. **提交验证**: 校验姓名和身份证号格式,提交前确认
5. **进度保存**: 中途退出保存已填写内容

---

### 1.4 资料完善页面 (pages/auth/profile-form.vue)

#### 设计目标
引导式的表单填写,突出专业能力展示

#### 页面布局
```
┌─────────────────────────────────┐
│   ← 完善资料                    │
│                                 │
│   完善您的个人资料               │
│   让客户更了解您的专业能力       │
│                                 │
│   [头像上传区域]                │
│                                 │
│   基本信息                      │
│   ┌────────────────────────┐  │
│   │ 昵称                    │  │
│   └────────────────────────┘  │
│   ┌────────────────────────┐  │
│   │ 性别  ○男 ○女           │  │
│   └────────────────────────┘  │
│   ┌────────────────────────┐  │
│   │ 所在城市                │  │
│   └────────────────────────┘  │
│                                 │
│   专业信息                      │
│   ┌────────────────────────┐  │
│   │ 擅长菜系(多选)          │  │
│   │ □川菜 □粤菜 □湘菜...   │  │
│   └────────────────────────┘  │
│   ┌────────────────────────┐  │
│   │ 从业年限                │  │
│   └────────────────────────┘  │
│   ┌────────────────────────┐  │
│   │ 个人简介                │  │
│   │ (多行文本框)            │  │
│   └────────────────────────┘  │
│                                 │
│   ┌────────────────────────┐  │
│   │ 完成并提交审核          │  │ 大金色按钮
│   └────────────────────────┘  │
│                                 │
└─────────────────────────────────┘
```

#### 视觉规范
**头像上传**:
```scss
.avatar-upload {
  padding: 48rpx 32rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24rpx;

  .avatar-wrapper {
    position: relative;
    width: 160rpx;
    height: 160rpx;

    .avatar {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      background: #F2EEE9;
      border: 4rpx solid #FFFFFF;
      box-shadow: 0 8rpx 24rpx rgba(26, 22, 20, 0.12);
      overflow: hidden;
    }

    .camera-badge {
      position: absolute;
      right: 0;
      bottom: 0;
      width: 48rpx;
      height: 48rpx;
      background: linear-gradient(135deg, #C9A961 0%, #D4B98C 100%);
      border-radius: 50%;
      border: 4rpx solid #FFFFFF;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4rpx 12rpx rgba(201, 169, 97, 0.3);

      .icon {
        width: 24rpx;
        height: 24rpx;
        color: #1A1614;
      }
    }
  }

  .avatar-tip {
    font-size: 24rpx;
    color: #8B7D6B;
  }
}
```

**表单分组**:
```scss
.form-group {
  padding: 0 32rpx;
  margin-bottom: 48rpx;

  .group-title {
    font-size: 30rpx;
    font-weight: 600;
    color: #1A1614;
    margin-bottom: 24rpx;
    padding-left: 16rpx;
    border-left: 4rpx solid #C9A961;
  }

  .form-item {
    margin-bottom: 24rpx;

    .label {
      font-size: 26rpx;
      color: #3A3630;
      margin-bottom: 12rpx;
      font-weight: 500;

      .required {
        color: #946A6A;
        margin-left: 4rpx;
      }
    }

    .input {
      height: 88rpx;
      padding: 0 32rpx;
      background: #FFFFFF;
      border: 2rpx solid #E5E0D8;
      border-radius: 16rpx;
      font-size: 28rpx;

      &:focus {
        border-color: #C9A961;
        box-shadow: 0 0 0 4rpx rgba(201, 169, 97, 0.1);
      }
    }

    .textarea {
      min-height: 180rpx;
      padding: 24rpx 32rpx;
      background: #FFFFFF;
      border: 2rpx solid #E5E0D8;
      border-radius: 16rpx;
      font-size: 28rpx;
      line-height: 1.6;

      &:focus {
        border-color: #C9A961;
        box-shadow: 0 0 0 4rpx rgba(201, 169, 97, 0.1);
      }
    }
  }
}
```

**菜系选择**:
```scss
.cuisine-selector {
  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 16rpx;

    .tag {
      padding: 16rpx 32rpx;
      background: #FFFFFF;
      border: 2rpx solid #E5E0D8;
      border-radius: 48rpx;
      font-size: 26rpx;
      color: #3A3630;
      transition: all 0.3s;

      &.selected {
        background: linear-gradient(135deg, #C9A961 0%, #D4B98C 100%);
        border-color: #C9A961;
        color: #1A1614;
        font-weight: 600;
        box-shadow: 0 4rpx 12rpx rgba(201, 169, 97, 0.2);
      }
    }
  }
}
```

#### 交互说明
1. **头像上传**: 支持拍照或相册选择,自动裁剪为正方形
2. **必填校验**: 必填项标红星,未填写不允许提交
3. **城市选择**: 省市区三级联动选择器
4. **菜系选择**: 多选,最多选择5个
5. **从业年限**: 下拉选择,1-30+年
6. **简介字数**: 20-200字限制,实时显示字数
7. **提交审核**: 提交后跳转至审核中页面

---

### 1.5 工作台页面 (pages/home/workbench.vue)

#### 设计目标
一目了然的工作概览,快速访问核心功能

#### 页面布局
```
┌─────────────────────────────────┐
│  工作台              🔔 ⚙️       │ 导航栏
├─────────────────────────────────┤
│                                 │
│  ╔═══════════════════════════╗ │
│  ║  [头像]  张大厨  V5 ⭐     ║ │ 用户卡片
│  ║  认证厨师 · 5年经验        ║ │ 金色渐变背景
│  ║  ────────────────────────  ║ │
│  ║  本月收入 ¥8,680  订单 23  ║ │
│  ╚═══════════════════════════╝ │
│                                 │
│  ┌─────┬─────┬─────┐           │
│  │ 待接单│ 进行中│ 待结算│        │ 快捷入口
│  │  5  │  2  │  3  │           │
│  └─────┴─────┴─────┘           │
│                                 │
│  今日订单 ──────────────── 全部 │
│                                 │
│  ┌─────────────────────────┐   │
│  │ #202501180001           │   │ 订单卡片
│  │ 川菜家宴 · 4人份         │   │
│  │ 2025-01-20 18:00        │   │
│  │ 朝阳区xxx小区            │   │
│  │ ¥680 [立即接单]          │   │
│  └─────────────────────────┘   │
│                                 │
│  ┌─────────────────────────┐   │
│  │ #202501180002           │   │
│  │ 粤菜商务宴 · 8人份       │   │
│  │ ...                     │   │
│  └─────────────────────────┘   │
│                                 │
├─────────────────────────────────┤
│   工作台    服务中心    我的     │ TabBar
└─────────────────────────────────┘
```

#### 视觉规范
**用户卡片**:
```scss
.user-card {
  margin: 24rpx 32rpx;
  padding: 32rpx;
  background: linear-gradient(135deg, #2C2420 0%, #3A3630 100%);
  border-radius: 24rpx;
  box-shadow: 0 8rpx 24rpx rgba(26, 22, 20, 0.15);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -20%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle,
      rgba(201, 169, 97, 0.15) 0%,
      transparent 70%
    );
  }

  .user-header {
    display: flex;
    align-items: center;
    gap: 24rpx;
    margin-bottom: 24rpx;

    .avatar {
      width: 96rpx;
      height: 96rpx;
      border-radius: 50%;
      border: 4rpx solid rgba(255, 255, 255, 0.2);
      box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.2);
    }

    .user-info {
      flex: 1;

      .name-row {
        display: flex;
        align-items: center;
        gap: 12rpx;
        margin-bottom: 8rpx;

        .name {
          font-size: 32rpx;
          font-weight: 700;
          color: #FFFFFF;
        }

        .level {
          padding: 4rpx 12rpx;
          background: linear-gradient(135deg, #C9A961 0%, #D4B98C 100%);
          border-radius: 12rpx;
          font-size: 20rpx;
          font-weight: 600;
          color: #1A1614;
        }
      }

      .tags {
        display: flex;
        gap: 12rpx;

        .tag {
          font-size: 22rpx;
          color: rgba(255, 255, 255, 0.8);
        }
      }
    }
  }

  .divider {
    height: 1rpx;
    background: rgba(255, 255, 255, 0.15);
    margin-bottom: 24rpx;
  }

  .stats {
    display: flex;
    justify-content: space-around;

    .stat-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8rpx;

      .value {
        font-size: 32rpx;
        font-weight: 700;
        color: #C9A961;
        font-family: $font-number;
      }

      .label {
        font-size: 24rpx;
        color: rgba(255, 255, 255, 0.7);
      }
    }
  }
}
```

**快捷入口**:
```scss
.quick-actions {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16rpx;
  padding: 0 32rpx 32rpx;

  .action-item {
    background: #FFFFFF;
    border-radius: 16rpx;
    padding: 24rpx;
    box-shadow: 0 4rpx 12rpx rgba(26, 22, 20, 0.06);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12rpx;
    transition: all 0.3s;

    &:active {
      transform: scale(0.95);
    }

    .count {
      font-size: 36rpx;
      font-weight: 700;
      color: #1A1614;
      font-family: $font-number;

      &.highlight {
        color: #C9A961;
      }
    }

    .label {
      font-size: 24rpx;
      color: #6B5D50;
    }
  }
}
```

**订单列表**:
```scss
.order-section {
  padding: 0 32rpx;

  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24rpx;

    .title {
      font-size: 30rpx;
      font-weight: 600;
      color: #1A1614;
    }

    .more {
      font-size: 26rpx;
      color: #8B7D6B;
      display: flex;
      align-items: center;
      gap: 4rpx;
    }
  }

  .order-list {
    display: flex;
    flex-direction: column;
    gap: 16rpx;
  }
}
```

**订单卡片** (复用order-card组件):
```scss
.order-card {
  background: #FFFFFF;
  border-radius: 16rpx;
  padding: 24rpx;
  box-shadow: 0 4rpx 12rpx rgba(26, 22, 20, 0.06);
  border-left: 4rpx solid #C9A961;

  .order-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16rpx;

    .order-no {
      font-size: 24rpx;
      color: #8B7D6B;
      font-family: $font-number;
    }

    .status-badge {
      padding: 6rpx 16rpx;
      background: rgba(201, 169, 97, 0.1);
      border-radius: 12rpx;
      font-size: 22rpx;
      color: #C9A961;
      font-weight: 600;
    }
  }

  .order-content {
    margin-bottom: 16rpx;

    .title {
      font-size: 28rpx;
      font-weight: 600;
      color: #1A1614;
      margin-bottom: 12rpx;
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
      font-family: $font-number;

      .unit {
        font-size: 24rpx;
      }
    }

    .action-btn {
      padding: 12rpx 32rpx;
      background: linear-gradient(135deg, #C9A961 0%, #D4B98C 100%);
      border-radius: 32rpx;
      font-size: 24rpx;
      font-weight: 600;
      color: #1A1614;
    }
  }
}
```

#### 交互说明
1. **下拉刷新**: 刷新用户数据和订单列表
2. **上拉加载**: 订单列表分页加载
3. **快捷入口**: 点击跳转至对应订单筛选页面
4. **订单卡片**: 点击查看详情,按钮执行对应操作
5. **实时更新**: 订单状态变化实时刷新

---

### 1.6 服务中心页面 (pages/service/service-center.vue)

#### 设计目标
清晰的服务分类,吸引用户了解平台服务

#### 页面布局
```
┌─────────────────────────────────┐
│  服务中心            🔍          │
├─────────────────────────────────┤
│                                 │
│  ┌─────────────────────────┐   │
│  │  [轮播图1 - 招募海报]   │   │ 320rpx高
│  └─────────────────────────┘   │
│   ● ○ ○                        │ 指示器
│                                 │
│  入驻服务                        │
│  ┌────────┬────────┐           │
│  │  👨‍🍳     │  🧑‍💼     │           │
│  │ 厨师入驻│服务员入驻│           │
│  │ 高收益  │灵活接单 │           │
│  └────────┴────────┘           │
│                                 │
│  增值服务                        │
│  ┌────────┬────────┐           │
│  │  🎁     │  📝     │           │
│  │推荐有礼│试做申请 │           │
│  │每人10元│快速晋级 │           │
│  └────────┴────────┘           │
│                                 │
│  平台信息                        │
│  ┌─────────────────────────┐   │
│  │ 📖 平台介绍              ▶ │
│  ├─────────────────────────┤   │
│  │ ❓ 帮助中心              ▶ │
│  ├─────────────────────────┤   │
│  │ ☎️  联系我们              ▶ │
│  └─────────────────────────┘   │
│                                 │
├─────────────────────────────────┤
│   工作台    服务中心    我的     │
└─────────────────────────────────┘
```

#### 视觉规范
**轮播图**:
```scss
.banner-swiper {
  height: 320rpx;
  margin: 24rpx 32rpx;
  border-radius: 16rpx;
  overflow: hidden;

  .swiper-item {
    border-radius: 16rpx;
    overflow: hidden;

    image {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  .indicator-dots {
    position: absolute;
    bottom: 16rpx;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    gap: 12rpx;

    .dot {
      width: 16rpx;
      height: 16rpx;
      border-radius: 8rpx;
      background: rgba(255, 255, 255, 0.4);
      transition: all 0.3s;

      &.active {
        width: 32rpx;
        background: #FFFFFF;
      }
    }
  }
}
```

**服务分组**:
```scss
.service-section {
  padding: 0 32rpx 32rpx;

  .section-title {
    font-size: 30rpx;
    font-weight: 600;
    color: #1A1614;
    margin-bottom: 24rpx;
    padding-left: 16rpx;
    border-left: 4rpx solid #C9A961;
  }

  .service-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 16rpx;
  }
}
```

**服务卡片**:
```scss
.service-card {
  background: linear-gradient(135deg, #FFFFFF 0%, #F9F7F5 100%);
  border-radius: 16rpx;
  padding: 32rpx 24rpx;
  box-shadow: 0 4rpx 12rpx rgba(26, 22, 20, 0.06);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16rpx;
  transition: all 0.3s;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    width: 80rpx;
    height: 80rpx;
    background: linear-gradient(135deg,
      rgba(201, 169, 97, 0.1) 0%,
      transparent 100%
    );
  }

  &:active {
    transform: scale(0.98);
  }

  .icon {
    width: 96rpx;
    height: 96rpx;
  }

  .title {
    font-size: 28rpx;
    font-weight: 600;
    color: #1A1614;
  }

  .subtitle {
    font-size: 24rpx;
    color: #C9A961;
    font-weight: 500;
  }

  .badge {
    position: absolute;
    top: 16rpx;
    right: 16rpx;
    padding: 4rpx 12rpx;
    background: linear-gradient(135deg, #C9A961 0%, #D4B98C 100%);
    border-radius: 12rpx;
    font-size: 20rpx;
    color: #1A1614;
    font-weight: 600;
  }
}
```

**信息列表**:
```scss
.info-list {
  margin: 0 32rpx 32rpx;
  background: #FFFFFF;
  border-radius: 16rpx;
  overflow: hidden;
  box-shadow: 0 4rpx 12rpx rgba(26, 22, 20, 0.06);

  .list-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 32rpx 24rpx;
    border-bottom: 1rpx solid #F2EEE9;

    &:last-child {
      border-bottom: none;
    }

    &:active {
      background: #F9F7F5;
    }

    .item-left {
      display: flex;
      align-items: center;
      gap: 16rpx;

      .icon {
        width: 40rpx;
        height: 40rpx;
        color: #C9A961;
      }

      .text {
        font-size: 28rpx;
        color: #1A1614;
      }
    }

    .arrow {
      width: 32rpx;
      height: 32rpx;
      color: #D4CEC3;
    }
  }
}
```

#### 交互说明
1. **轮播图**: 3秒自动切换,支持手动滑动
2. **服务卡片**: 点击跳转至对应服务页面
3. **列表项**: 点击跳转或打开WebView
4. **新人标识**: 新用户显示"新人专享"标签

---

### 1.7 个人中心页面 (pages/profile/personal-center.vue)

#### 设计目标
个性化的用户空间,快速访问账户功能

#### 页面布局
```
┌─────────────────────────────────┐
│  个人中心            ⚙️          │
├─────────────────────────────────┤
│                                 │
│  ┌═══════════════════════════┐ │
│  ║   [头像]                  ║ │ 用户信息卡
│  ║   张大厨  V5 ⭐           ║ │ 金色渐变背景
│  ║   13812345678             ║ │
│  ║   ─────────────────────   ║ │
│  ║   [编辑资料]              ║ │
│  ╚═══════════════════════════╝ │
│                                 │
│  ┌─────┬─────┬─────┬─────┐    │
│  │我的钱包│ 我的等级│ 我的订单│消息│
│  │ ¥8680│  V5  │  128 │ 5 │   │
│  └─────┴─────┴─────┴─────┘    │
│                                 │
│  我的服务                        │
│  ┌─────────────────────────┐   │
│  │ 💳 我的银行卡            ▶ │
│  ├─────────────────────────┤   │
│  │ 📊 收入明细              ▶ │
│  ├─────────────────────────┤   │
│  │ ⭐ 我的评价              ▶ │
│  └─────────────────────────┘   │
│                                 │
│  平台服务                        │
│  ┌─────────────────────────┐   │
│  │ 📖 平台介绍              ▶ │
│  ├─────────────────────────┤   │
│  │ ❓ 帮助中心              ▶ │
│  ├─────────────────────────┤   │
│  │ ☎️  联系客服              ▶ │
│  └─────────────────────────┘   │
│                                 │
│  ┌─────────────────────────┐   │
│  │      退出登录            │   │ 灰色按钮
│  └─────────────────────────┘   │
│                                 │
├─────────────────────────────────┤
│   工作台    服务中心    我的     │
└─────────────────────────────────┘
```

#### 视觉规范
**用户信息卡**:
```scss
.profile-header {
  margin: 24rpx 32rpx;
  padding: 40rpx 32rpx;
  background: linear-gradient(135deg, #2C2420 0%, #3A3630 100%);
  border-radius: 24rpx;
  box-shadow: 0 8rpx 24rpx rgba(26, 22, 20, 0.15);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -20%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle,
      rgba(201, 169, 97, 0.15) 0%,
      transparent 70%
    );
  }

  .user-info {
    display: flex;
    align-items: center;
    gap: 24rpx;
    margin-bottom: 32rpx;
    position: relative;
    z-index: 2;

    .avatar-wrapper {
      position: relative;

      .avatar {
        width: 128rpx;
        height: 128rpx;
        border-radius: 50%;
        border: 4rpx solid rgba(255, 255, 255, 0.2);
        box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.2);
      }

      .level-badge {
        position: absolute;
        bottom: -4rpx;
        right: -4rpx;
        padding: 4rpx 12rpx;
        background: linear-gradient(135deg, #C9A961 0%, #D4B98C 100%);
        border-radius: 12rpx;
        font-size: 20rpx;
        font-weight: 600;
        color: #1A1614;
        box-shadow: 0 2rpx 8rpx rgba(201, 169, 97, 0.3);
      }
    }

    .user-details {
      flex: 1;

      .name-row {
        display: flex;
        align-items: center;
        gap: 12rpx;
        margin-bottom: 12rpx;

        .name {
          font-size: 32rpx;
          font-weight: 700;
          color: #FFFFFF;
        }

        .verified {
          width: 32rpx;
          height: 32rpx;
          color: #C9A961;
        }
      }

      .phone {
        font-size: 24rpx;
        color: rgba(255, 255, 255, 0.7);
        font-family: $font-number;
      }
    }
  }

  .divider {
    height: 1rpx;
    background: rgba(255, 255, 255, 0.15);
    margin-bottom: 24rpx;
  }

  .edit-btn {
    width: 100%;
    height: 72rpx;
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10rpx);
    border: 1rpx solid rgba(255, 255, 255, 0.2);
    border-radius: 36rpx;
    color: #FFFFFF;
    font-size: 26rpx;
    font-weight: 500;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8rpx;
    transition: all 0.3s;

    &:active {
      background: rgba(255, 255, 255, 0.15);
    }
  }
}
```

**数据卡片**:
```scss
.data-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16rpx;
  padding: 0 32rpx 32rpx;

  .data-card {
    background: #FFFFFF;
    border-radius: 16rpx;
    padding: 24rpx 12rpx;
    box-shadow: 0 4rpx 12rpx rgba(26, 22, 20, 0.06);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12rpx;
    transition: all 0.3s;

    &:active {
      transform: scale(0.95);
    }

    .value {
      font-size: 28rpx;
      font-weight: 700;
      color: #1A1614;
      font-family: $font-number;

      &.highlight {
        color: #C9A961;
      }
    }

    .label {
      font-size: 22rpx;
      color: #6B5D50;
    }

    .badge {
      position: absolute;
      top: 8rpx;
      right: 8rpx;
      width: 16rpx;
      height: 16rpx;
      background: #946A6A;
      border-radius: 50%;
    }
  }
}
```

**功能列表**:
```scss
.function-section {
  padding: 0 32rpx 32rpx;

  .section-title {
    font-size: 26rpx;
    color: #8B7D6B;
    margin-bottom: 16rpx;
    padding-left: 16rpx;
  }

  .function-list {
    background: #FFFFFF;
    border-radius: 16rpx;
    overflow: hidden;
    box-shadow: 0 4rpx 12rpx rgba(26, 22, 20, 0.06);

    .function-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 32rpx 24rpx;
      border-bottom: 1rpx solid #F2EEE9;

      &:last-child {
        border-bottom: none;
      }

      &:active {
        background: #F9F7F5;
      }

      .item-left {
        display: flex;
        align-items: center;
        gap: 16rpx;

        .icon {
          width: 40rpx;
          height: 40rpx;
          color: #C9A961;
        }

        .text {
          font-size: 28rpx;
          color: #1A1614;
        }
      }

      .item-right {
        display: flex;
        align-items: center;
        gap: 12rpx;

        .extra {
          font-size: 24rpx;
          color: #8B7D6B;
        }

        .arrow {
          width: 32rpx;
          height: 32rpx;
          color: #D4CEC3;
        }
      }
    }
  }
}
```

**退出按钮**:
```scss
.logout-btn {
  margin: 48rpx 32rpx 32rpx;
  height: 88rpx;
  background: #FFFFFF;
  border: 2rpx solid #E5E0D8;
  border-radius: 44rpx;
  color: #946A6A;
  font-size: 28rpx;
  font-weight: 500;
  box-shadow: 0 4rpx 12rpx rgba(26, 22, 20, 0.04);

  &:active {
    background: #F9F7F5;
  }
}
```

#### 交互说明
1. **头像点击**: 查看大图或更换头像
2. **编辑资料**: 跳转至资料编辑页
3. **数据卡片**: 点击跳转至对应详情页
4. **功能列表**: 点击跳转至对应功能页面
5. **退出登录**: 二次确认弹窗,确认后清除登录状态

---

## 🔄 未完待续...

由于文档较长,后续将继续补充:
- 二、子包页面设计 (19个页面)
  - 订单子包 (2个)
  - 个人资料子包 (7个)
  - 服务子包 (5个)
  - 消息子包 (3个)
  - 邀请子包 (2个)

请查看下一个文档文件继续阅读。
