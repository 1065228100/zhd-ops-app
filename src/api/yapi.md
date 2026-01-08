# YApi 接口对接流程指南 (AI 专用)

本文档为 AI 提供标准化的 YApi 接口对接流程，确保高效准确地完成接口对接任务。

---

## Cookie 配置（重要）

**YApi Cookie 配置**（用于身份认证）：

```
Cookie:_yapi_token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1aWQiOjQ5MCwiaWF0IjoxNzY2MzgxNTU5LCJleHAiOjE3NjY5ODYzNTl9.8DxMSRKFF5fDyPVV3_s1k5HGUznv7IUUKzEsiuSrpkg; _yapi_uid=490
```

**使用说明**：
- AI 在调用 YApi API 时，直接使用上述 Cookie 进行身份认证
- 用户无需在每次对话时重复提供 Cookie
- 如果 Cookie 过期（接口返回 401 或认证失败），请用户更新此配置

**Cookie 有效期**：
- 过期时间：2025-02-20（根据 exp 计算）
- 如果过期，用户需要重新登录 YApi 并更新此配置

---

## 一、接口信息获取方案（必读）

### 重要提示

**获取接口完整定义是对接工作的第一步，也是最重要的一步！**
- 禁止凭猜测对接接口
- 禁止在未获取完整定义时就开始编码
- 必须先获取接口 ID，然后调用 YApi API 获取完整定义

---

### 1.1 标准方案：使用 YApi API（必须使用）

#### 步骤 1：用户提供必要信息

**用户需要提供：**
1. **接口分类页面 URL**：
   ```
   http://192.168.1.128:3000/project/339/interface/api/cat_9895
   ```

#### 步骤 2：从 URL 中提取分类 ID

```bash
# 从 URL 中提取 catid（cat_ 后面的数字）
# 示例：http://192.168.1.128:3000/project/339/interface/api/cat_9895
# catid = 9895
```

#### 步骤 3：调用 YApi 列表 API 获取该分类下的所有接口

**使用 curl 命令调用 YApi API：**

```bash
curl -X GET \
  'http://192.168.1.128:3000/api/interface/list_cat?page=1&limit=100&catid=9895' \
  -H 'Cookie: yapi_token=xxx; _yapi_uid=xxx' \
  -H 'Content-Type: application/json'
```

**返回的接口列表数据结构：**
```json
{
  "errcode": 0,
  "data": {
    "count": 10,
    "list": [
      {
        "_id": 55676,
        "title": "获取列表",
        "method": "GET",
        "path": "/api/example/list",
        "status": "done"
      }
    ]
  }
}
```

#### 步骤 4：根据页面需求筛选接口

**从接口列表中筛选需要的接口（通过关键字匹配）**

#### 步骤 5：逐个调用详情 API 获取完整定义

```bash
curl -X GET \
  'http://192.168.1.128:3000/api/interface/get?id=55676' \
  -H 'Cookie: yapi_token=xxx; _yapi_uid=xxx' \
  -H 'Content-Type: application/json'
```

#### 步骤 6：向用户展示收集到的接口，请求确认

展示格式：
```
已收集到以下接口定义：

1. 获取列表
   接口 ID: 55676
   方法: GET /api/example/list
   返回字段: id, name, status, createTime...

请确认是否开始对接这些接口？
```

#### 步骤 7：解析接口定义

```javascript
// 解析 JSON Schema 格式的返回数据
const resBodySchema = JSON.parse(interfaceData.res_body);

// resBodySchema 结构示例：
{
  "type": "object",
  "properties": {
    "code": {
      "type": "integer",
      "description": "业务编号"
    },
    "data": {
      "type": "object",
      "properties": {
        "total": {
          "type": "integer",
          "description": "总数"
        }
      }
    }
  }
}
```

**关键字段说明：**
- `data.method` - 请求方法（GET/POST/PUT/DELETE）
- `data.path` - 接口路径
- `data.req_query` - Query 参数数组
- `data.req_body_form` - Body 参数（POST 请求）
- `data.res_body` - 返回数据的 JSON Schema

---

### 1.2 故障排查清单

1. **Cookie 过期**
   ```
   错误：直接放弃 → 正确：请求用户提供新的 YApi Cookie
   ```

2. **无法从 URL 提取分类 ID**
   ```
   错误：开始猜测 → 正确：告诉用户 "URL 格式不正确，请提供类似 .../cat_9895 格式的 URL"
   ```

3. **curl 调用失败**
   ```
   错误：忽略错误 → 正确：报告错误（检查 Cookie 是否有效），停止对接
   ```

---

## 二、接口定义规范

### 2.1 文件结构

**本项目 API 文件统一放在 `src/api/` 目录下**

每个模块一个文件，类型定义和 API 函数放在同一文件中：
```
src/api/
├── index.ts        # API 统一导出
├── auth.ts         # 认证相关接口
├── user.ts         # 用户相关接口
├── order.ts        # 订单相关接口
├── message.ts      # 消息相关接口
├── invite.ts       # 邀请相关接口
└── [模块名].ts     # 其他模块接口
```

### 2.2 API 文件结构规范

```typescript
// src/api/[模块名].ts

/**
 * [模块名]相关接口
 */
import request from '@/utils/request'
import type { CustomRequestOptions } from '@/interceptors/request'

// ==================== 类型定义 ====================

/**
 * 枚举类型（如有）
 */
export enum ExampleStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED'
}

/**
 * 请求参数类型
 */
export interface ExampleListParams {
  /** 页码 */
  pageNo?: number
  /** 每页数量 */
  pageSize?: number
  /** 状态 */
  status?: string
}

/**
 * 数据项类型
 */
export interface ExampleItem {
  /** 主键ID */
  id: number
  /** 名称 */
  name: string
  /** 状态 */
  status: string
  /** 创建时间 */
  createTime: string
}

/**
 * 分页响应类型
 */
export interface ExamplePageResponse {
  /** 数据列表 */
  list: ExampleItem[]
  /** 总条数 */
  total: number
}

// ==================== API 函数 ====================

/**
 * 分页查询列表
 * @param params 查询参数
 * @param options 请求选项
 */
export const getExampleList = (
  params?: ExampleListParams,
  options?: CustomRequestOptions
) => {
  return request<ExamplePageResponse>('/api/example/list', {
    method: 'GET',
    params,
    ...options
  })
}

/**
 * 获取详情
 * @param id 主键ID
 * @param options 请求选项
 */
export const getExampleDetail = (
  id: number | string,
  options?: CustomRequestOptions
) => {
  return request<ExampleItem>(`/api/example/${id}`, {
    method: 'GET',
    ...options
  })
}

/**
 * 创建
 * @param data 数据
 * @param options 请求选项
 */
export const createExample = (
  data: Partial<ExampleItem>,
  options?: CustomRequestOptions
) => {
  return request<number>('/api/example/create', {
    method: 'POST',
    data,
    ...options
  })
}

/**
 * 更新
 * @param data 数据
 * @param options 请求选项
 */
export const updateExample = (
  data: ExampleItem,
  options?: CustomRequestOptions
) => {
  return request<boolean>('/api/example/update', {
    method: 'PUT',
    data,
    ...options
  })
}

/**
 * 删除
 * @param id 主键ID
 * @param options 请求选项
 */
export const deleteExample = (
  id: number | string,
  options?: CustomRequestOptions
) => {
  return request<boolean>(`/api/example/${id}`, {
    method: 'DELETE',
    ...options
  })
}
```

### 2.3 请求方法使用规范

本项目封装了以下请求方法（位于 `src/utils/request.ts`）：

```typescript
import request from '@/utils/request'

// 标准 request 方法（推荐使用）
request<T>(url: string, options?: {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  data?: any           // POST/PUT 请求体
  params?: object      // Query 参数
  headers?: object     // 自定义请求头
  hideErrorToast?: boolean  // 是否隐藏错误提示
  signal?: AbortSignal // 取消信号
})

// 快捷方法（可选）
import { get, post, put, del } from '@/utils/request'

get<T>(url, params?, options?)
post<T>(url, data?, options?)
put<T>(url, data?, options?)
del<T>(url, params?, options?)
```

**重要说明：**
- 推荐使用标准 `request` 方法，配合 `CustomRequestOptions` 类型
- API 函数需要接收 `options?: CustomRequestOptions` 参数并透传

### 2.4 响应数据说明

**通用响应格式（`ApiResponse<T>`）：**
```typescript
interface ApiResponse<T> {
  code: number      // 业务码
  message: string   // 提示信息
  msg?: string      // 提示信息（兼容）
  success?: boolean // 是否成功
  data: T           // 业务数据
}
```

**成功状态码白名单**：`200`、`201`、`0` 或 `success === true`

**登录过期状态码**：`401`、`600`、`601`
- 响应拦截器会自动清除用户信息并跳转登录页

### 2.5 类型定义规范

**根据 YApi 返回的 JSON Schema 定义 TypeScript 类型：**

```typescript
/**
 * 接口描述
 */
export interface ResponseType {
  /** 字段描述 */
  fieldName: type
  /** 可选字段 */
  optionalField?: type
}
```

**类型映射规则：**
| JSON Schema | TypeScript |
|-------------|------------|
| `integer` (int32/int64) | `number` |
| `string` | `string` |
| `boolean` | `boolean` |
| `array` | `Type[]` |
| `object` | 自定义 `interface` |
| `string` (format: date-time) | `string` |

### 2.6 命名规范

**API 函数命名：**
| 操作 | 命名格式 | 示例 |
|------|----------|------|
| 获取列表 | `getXxxList` | `getOrderList` |
| 分页查询 | `getXxxPage` | `getUserPage` |
| 获取详情 | `getXxxDetail` | `getOrderDetail` |
| 创建 | `createXxx` | `createOrder` |
| 更新 | `updateXxx` | `updateProfile` |
| 删除 | `deleteXxx` | `deleteMessage` |
| 提交 | `submitXxx` | `submitApplication` |
| 标记/设置 | `markXxx` / `setXxx` | `markMessageRead` |

**类型命名：**
| 类型 | 命名格式 | 示例 |
|------|----------|------|
| 请求参数 | `XxxParams` | `OrderListParams` |
| 响应数据 | `XxxResponse` | `LoginResponse` |
| 数据实体 | `XxxItem` / `Xxx` | `OrderItem`、`UserInfo` |
| 枚举类型 | `XxxStatus` / `XxxType` | `OrderStatus` |

---

## 三、接口对接流程

### 步骤 1：分析页面需求

1. 查看页面 UI 和功能
2. 确定需要对接哪些接口
3. 识别页面使用的数据字段
4. 列出需要对接的接口清单

### 步骤 2：获取所有接口的完整定义

参考第一章的详细流程：
1. 从 URL 中提取分类 ID
2. 调用 YApi 列表 API 获取所有接口
3. 根据页面需求筛选接口
4. 逐个调用详情 API 获取完整定义
5. 向用户展示收集到的接口，请求确认

### 步骤 3：定义类型与创建 API 函数

**在 `src/api/[模块名].ts` 中：**

1. 定义枚举类型（如有状态、类型等）
2. 定义请求参数类型
3. 定义响应数据类型
4. 创建 API 函数

### 步骤 4：更新统一导出

**在 `src/api/index.ts` 中添加导出：**

```typescript
// [模块名]相关
export * from './[模块名]'
```

### 步骤 5：在页面中使用

```vue
<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getExampleList, type ExampleItem, type ExampleListParams } from '@/api/example'

// 列表数据
const tableData = ref<ExampleItem[]>([])
const total = ref(0)
const loading = ref(false)

// 查询参数
const queryParams = ref<ExampleListParams>({
  pageNo: 1,
  pageSize: 10
})

// 加载数据
const loadData = async () => {
  loading.value = true
  try {
    const res = await getExampleList(queryParams.value)
    tableData.value = res.data.list
    total.value = res.data.total
  } catch (error) {
    console.error('加载失败:', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadData()
})
</script>
```

### 步骤 6：验证和测试

1. 检查是否有 TypeScript 类型错误
2. 确认字段映射正确
3. 测试接口调用

---

## 四、时间格式化规范

**本项目使用 dayjs 进行时间格式化**

```typescript
import dayjs from 'dayjs'

// 格式化当前时间
dayjs().format('YYYY-MM-DD HH:mm:ss')  // 2025-01-15 14:30:45
dayjs().format('YYYY-MM-DD')            // 2025-01-15

// 格式化指定时间
dayjs(timestamp).format('YYYY-MM-DD HH:mm:ss')
dayjs('2025-01-15').format('YYYY年MM月DD日')
```

**常用格式化模板：**
| 格式 | 模板 | 示例输出 |
|------|------|----------|
| 日期时间 | `YYYY-MM-DD HH:mm:ss` | `2025-01-15 14:30:45` |
| 仅日期 | `YYYY-MM-DD` | `2025-01-15` |
| 仅时间 | `HH:mm:ss` | `14:30:45` |
| 中文格式 | `YYYY年MM月DD日` | `2025年01月15日` |

---

## 五、对接检查清单

**完成接口对接前，请确认：**

### 接口定义获取
- [ ] 已通过 YApi API 获取完整接口定义
- [ ] 已向用户展示收集到的接口并获得确认

### 类型定义
- [ ] 类型定义完全按照接口返回的字段定义
- [ ] 添加了清晰的字段注释（JSDoc 格式）
- [ ] 可选字段正确标记（`?:`）

### API 函数
- [ ] API 函数命名规范
- [ ] 使用正确的请求方法（GET/POST/PUT/DELETE）
- [ ] 泛型类型正确
- [ ] 接收并透传 `options?: CustomRequestOptions` 参数

### 统一导出
- [ ] 在 `src/api/index.ts` 中添加了导出

### 页面对接
- [ ] 正确导入 API 函数和类型
- [ ] 添加了 loading 状态
- [ ] 添加了错误处理

---

## 六、核心原则

### 原则 1：永远不要猜测

```
错误："我觉得这个接口应该返回 xxx 字段"
正确："我必须先通过 YApi API 获取完整的接口定义"
```

### 原则 2：获取接口定义是第一步

```
正确流程：
1. 分析页面需求
2. 从 URL 提取 catid
3. 调用 list_cat API 获取接口列表
4. 筛选需要的接口
5. 调用 interface/get 获取完整定义
6. 展示接口，请求确认
7. 开始编码
```

### 原则 3：遇到问题不要绕过

- Cookie 过期 → 请求用户提供新 Cookie
- URL 格式错误 → 告诉用户正确格式
- API 调用失败 → 报告错误，停止对接

### 原则 4：类型定义必须准确

- 完全按照 YApi 返回的字段定义
- 不要自己修改字段名
- 有疑问在对接时向用户说明

---

## 七、快速参考

### YApi API 地址

- **列表**：`http://192.168.1.128:3000/api/interface/list_cat?page=1&limit=100&catid={catid}`
- **详情**：`http://192.168.1.128:3000/api/interface/get?id={interfaceId}`
- **项目地址**：`http://192.168.1.128:3000/project/339/interface/api/{interfaceId}`

### 项目配置

**API 基准地址**（`src/interceptors/request.ts`）：
```typescript
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://tyunshan-customized.evisioncn.com/api'
```

**Token 携带方式**：
```typescript
// 请求头中添加 token
options.header.token = token
```

### 项目 API 目录

```
src/api/
├── index.ts        # API 统一导出（新增模块需在此导出）
├── auth.ts         # 认证相关（登录、验证码、实名认证）
├── user.ts         # 用户相关（个人信息、钱包、银行卡）
├── order.ts        # 订单相关（列表、详情、接单、服务）
├── message.ts      # 消息相关（列表、已读、设置）
├── invite.ts       # 邀请相关（邀请码、列表、统计）
└── [新模块].ts     # 新增模块
```

### 请求方法导入

```typescript
// 推荐：使用默认导出的 request 方法
import request from '@/utils/request'
import type { CustomRequestOptions } from '@/interceptors/request'

// 可选：使用快捷方法
import { get, post, put, del } from '@/utils/request'
```

---

## 八、提示词模板（用户使用指南）

### 8.1 基础对接模板

**场景：对接一个新模块的接口**

```
请帮我对接接口，YApi 分类地址：
http://192.168.1.128:3000/project/339/interface/api/cat_[分类ID]

请按照 src/api/yapi.md 文档规范进行对接。
```

### 8.2 指定页面对接模板

**场景：为某个页面对接所需接口**

```
请帮我为 [页面名称] 页面对接接口。

页面路径：src/views/[模块]/[页面].vue
YApi 分类地址：http://192.168.1.128:3000/project/339/interface/api/cat_[分类ID]

页面需要的功能：
1. [功能1，如：分页查询列表]
2. [功能2，如：新增/编辑数据]
3. [功能3，如：删除数据]

请按照 src/api/yapi.md 文档规范进行对接。
```

### 8.3 完整对接模板（推荐）

**场景：需要完整对接**

```
请帮我对接 [模块名称] 相关接口。

## 基本信息
- YApi 分类地址：http://192.168.1.128:3000/project/339/interface/api/cat_[分类ID]
- API 文件：src/api/[模块名].ts（新建/已存在）
- 页面路径：src/views/[模块]/index.vue

## 需要对接的接口
1. [接口1名称] - [用途说明]
2. [接口2名称] - [用途说明]
3. [接口3名称] - [用途说明]

## 要求
- 按照 src/api/yapi.md 文档规范进行对接
```

### 8.4 单个接口对接模板

**场景：只对接一个特定接口**

```
请帮我对接单个接口。

接口地址：http://192.168.1.128:3000/project/339/interface/api/[接口ID]
添加到文件：src/api/[模块名].ts

请按照 src/api/yapi.md 文档规范进行对接。
```

### 8.5 接口更新模板

**场景：接口有变更，需要更新类型定义**

```
请帮我更新接口定义。

接口地址：http://192.168.1.128:3000/project/339/interface/api/[接口ID]
API 文件：src/api/[模块名].ts
函数名称：[函数名]

接口有变更，请重新获取接口定义并更新类型。
```

---

## 九、常见问题

### Q1：如何获取 YApi 分类地址？

1. 登录 YApi：http://192.168.1.128:3000
2. 进入项目 339
3. 点击左侧接口分类
4. 复制浏览器地址栏的 URL

### Q2：Cookie 过期了怎么办？

1. 重新登录 YApi
2. 打开浏览器开发者工具（F12）
3. 切换到 Application/Storage → Cookies
4. 复制 `yapi_token` 和 `_yapi_uid` 的值
5. 更新本文档顶部的 Cookie 配置

### Q3：接口文档和实际返回不一致怎么办？

在对接时向用户说明差异，并标注"需要与后端确认"。

### Q4：如何只获取接口定义而不写代码？

```
请获取以下接口的完整定义，不需要写代码：
http://192.168.1.128:3000/project/339/interface/api/cat_[分类ID]

只需要展示接口列表和字段定义即可。
```

### Q5：新增的 API 文件需要做什么？

1. 在 `src/api/` 目录下创建 `[模块名].ts` 文件
2. 在 `src/api/index.ts` 中添加导出：`export * from './[模块名]'`
