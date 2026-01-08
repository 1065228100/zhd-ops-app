# 掌灯私宴运营端小程序 (zhd-ops-app)

> 基于 UniApp + Vue3 + TypeScript 的私厨服务员接单平台

## 📱 项目简介

掌灯私宴运营端小程序是一个为私厨和服务员提供接单服务的 O2O 平台，支持微信小程序、H5 和 App 多端运行。

## 🎨 技术栈

- **基础框架**: UniApp + Vue 3 + TypeScript
- **构建工具**: Vite 5
- **状态管理**: Pinia + 持久化插件
- **UI 组件库**: uv-ui
- **CSS 方案**: UnoCSS (原子化 CSS)
- **列表分页**: z-paging
- **数据请求**: @tanstack/vue-query
- **日期处理**: dayjs
- **代码规范**: ESLint + Prettier + StyleLint

## 🚀 快速开始

### 环境要求

- Node.js >= 16.0.0
- pnpm >= 8.0.0

### 安装依赖

```bash
pnpm install
```

### 开发命令

```bash
# H5 开发
pnpm dev

# 微信小程序开发
pnpm dev:mp-weixin

# App 开发
pnpm dev:app
```

### 构建命令

```bash
# 构建 H5
pnpm build

# 构建微信小程序
pnpm build:mp-weixin

# 构建 App
pnpm build:app
```

### 代码检查

```bash
# 类型检查
pnpm type-check

# ESLint 检查
pnpm lint

# ESLint 修复
pnpm lint:fix

# Prettier 格式化
pnpm format
```

## 📂 项目结构

```
zhd-ops-app/
├── src/
│   ├── pages/                    # 主包页面 (7个核心页面)
│   │   ├── auth/                # 认证模块 (4个)
│   │   ├── home/                # 工作台 (1个 - tabBar)
│   │   ├── service/             # 服务中心 (1个 - tabBar)
│   │   └── profile/             # 个人中心 (1个 - tabBar)
│   ├── subPackages/             # 分包目录 (19个页面)
│   │   ├── order/              # 订单分包 (2个)
│   │   ├── service/            # 服务分包 (5个)
│   │   ├── profile/            # 个人分包 (7个)
│   │   ├── message/            # 消息分包 (3个)
│   │   └── invite/             # 邀请分包 (2个)
│   ├── components/              # 组件目录
│   ├── stores/                  # 状态管理
│   ├── api/                     # API接口
│   ├── utils/                   # 工具函数
│   ├── types/                   # 类型定义
│   ├── composables/             # 组合式函数
│   ├── interceptors/            # 请求拦截器
│   ├── static/                  # 静态资源
│   ├── App.vue                  # 应用入口
│   ├── main.ts                  # 主文件
│   ├── pages.json               # 页面配置 (含分包配置)
│   ├── manifest.json            # 应用配置
│   └── uni.scss                 # 全局样式
├── docs/                        # 项目文档
├── .env.development             # 开发环境变量
├── .env.production              # 生产环境变量
├── tsconfig.json                # TS配置
├── vite.config.ts               # Vite配置
├── uno.config.ts                # UnoCSS配置
├── .eslintrc.cjs                # ESLint配置
├── .prettierrc.json             # Prettier配置
└── package.json                 # 项目配置
```

## 🎨 设计系统

### 云山掌灯主题

**主色调**:
- 云山墨棕 `#3A3630` - 主色 (60%)
- 掌灯茶褐 `#8B7D6B` - 辅助色
- 月白底色 `#F9F7F5` - 背景色

**辅助色**:
- 鎏金点缀 `#D4B98C` - 强调色 (15%)
- 竹青提示 `#738B70` - 成功色
- 烟红警示 `#946A6A` - 危险色

### 设计规范

- **圆角**: 统一 24rpx (12px)
- **间距**: 8/16/32/48/64/80rpx
- **字体**: 20-56rpx 阶梯式
- **动画**: 0.15s/0.3s/0.5s

## 📖 功能模块

### 认证模块
- 手机号登录
- 角色选择（厨师/服务员）
- 实名认证
- 资料完善

### 订单模块
- 订单列表（多状态筛选）
- 订单详情
- 接单流程
- 服务流程管理
- 结算审核

### 个人中心
- 个人信息管理
- 等级系统 (V1-V5)
- 钱包功能
- 银行卡管理
- 收入明细

### 邀请模块
- 邀请好友
- 邀请记录
- 奖励管理

### 消息模块
- 消息中心
- 消息推送
- 消息设置

## ⚡ 性能优化

### 分包加载策略

为提升小程序启动速度和用户体验，项目采用了**分包加载**优化方案：

#### 主包 (7个页面)
- **核心页面**：3个 tabBar 页面 (工作台、服务中心、个人中心)
- **认证流程**：4个认证相关页面 (登录、角色选择、实名认证、完善资料)

#### 分包策略 (5个分包，19个页面)

| 分包 | 页面数 | 说明 |
|------|--------|------|
| **order** | 2 | 订单列表、订单详情 |
| **service** | 5 | 厨师/服务员入驻、试菜申请、平台介绍、帮助中心 |
| **profile** | 7 | 个人资料、等级、钱包、收入、设置、银行卡 |
| **message** | 3 | 消息中心、消息详情、消息设置 |
| **invite** | 2 | 邀请中心、邀请分享 |

#### 优化效果
- ⚡ **主包体积减少 73%** - 从26个页面优化至7个
- 🚀 **启动速度提升** - 主包加载时间显著降低
- 📦 **按需加载** - 分包页面仅在首次访问时加载
- 💾 **流量节省** - 用户只下载使用到的分包

#### 路径映射

分包页面路径规则：`/subPackages/{分包名}/{页面名}`

```javascript
// 示例
'/subPackages/order/order-list'          // 订单列表
'/subPackages/service/chef-advantages'   // 厨师入驻
'/subPackages/profile/wallet'            // 我的钱包
'/subPackages/message/message-center'    // 消息中心
'/subPackages/invite/invite-center'      // 邀请中心
```

## 🔧 开发指南

### VS Code 推荐插件

```json
{
  "recommendations": [
    "Vue.volar",
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "antfu.unocss",
    "uni-helper.uni-app-schemas-vscode",
    "uni-helper.uni-app-snippets-vscode"
  ]
}
```

### 配置微信开发者工具

1. 打开微信开发者工具
2. 导入项目: 选择 `dist/dev/mp-weixin` 目录
3. AppID: 使用测试号或正式 AppID
4. 开启 "不校验合法域名"、"ES6 转 ES5"、"使用 npm 模块"

## 📝 开发进度

### 已完成 ✅
- [x] 完成所有页面开发 (26个页面)
- [x] 完成组件开发 (5个公共组件)
- [x] 完成状态管理 (4个 Store)
- [x] 完成 API 层封装 (7个接口模块)
- [x] 完成分包优化 (5个分包)
- [x] 完成样式系统 (UnoCSS + 云山掌灯主题)

### 进行中 🔄
- [ ] 对接后端 API (当前使用 Mock 数据)
- [ ] 完善单元测试
- [ ] 微信授权配置 (需配置 AppID)

### 待开始 📋
- [ ] 接入微信支付
- [ ] 配置订阅消息推送
- [ ] 图片上传对接 OSS
- [ ] 小程序性能优化
- [ ] 小程序审核上线

## 📚 相关文档

### 项目文档
- [MIGRATION_PROGRESS.md](./MIGRATION_PROGRESS.md) - 迁移进度跟踪（含分包优化详情）
- [STARTUP.md](./STARTUP.md) - 项目启动指南

### 迁移文档
完整的迁移文档请查看 [docs](../私厨服务端/docs/) 目录：

- [00 - 项目概述](../私厨服务端/docs/00-项目概述.md)
- [01 - 技术栈对比与迁移策略](../私厨服务端/docs/01-技术栈对比与迁移策略.md)
- [02 - 详细迁移指南](../私厨服务端/docs/02-详细迁移指南.md)
- [03 - API 接口适配文档](../私厨服务端/docs/03-API接口适配文档.md)
- [04 - 样式迁移与 UnoCSS 配置](../私厨服务端/docs/04-样式迁移与UnoCSS配置.md)
- [05 - 功能模块迁移清单](../私厨服务端/docs/05-功能模块迁移清单.md)
- [06 - 测试与发布指南](../私厨服务端/docs/06-测试与发布指南.md)

## 👥 团队

掌灯私宴开发团队

## 📄 License

MIT

---

**当前版本**: v1.1.0
**更新日期**: 2025-12-12
**最新更新**: 完成小程序分包优化，主包体积减少73%
