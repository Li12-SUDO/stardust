# Stardust 时尚电商 API 接口文档

> **项目**: Stardust 时尚电商
> **后端技术**: SpringBoot + MyBatis
> **数据库**: MySQL (utf8mb4)
> **接口风格**: RESTful
> **版本**: v1.0

---

## 目录

- [1. 通用说明](#1-通用说明)
- [2. 用户模块](#2-用户模块)
- [3. 商品模块](#3-商品模块)
- [4. 轮播图模块](#4-轮播图模块)
- [5. 购物车模块](#5-购物车模块)
- [6. 订单模块](#6-订单模块)
- [7. 地址模块](#7-地址模块)
- [8. 消息模块](#8-消息模块)

---

## 1. 通用说明

### 1.1 基础地址

```
http://localhost:8080
```

### 1.2 统一响应格式

所有接口均返回如下 JSON 结构：

```json
{
  "code": 200,
  "message": "success",
  "data": {}
}
```

| 字段 | 类型 | 说明 |
|------|------|------|
| `code` | number | 状态码，200 表示成功，其他表示失败 |
| `message` | string | 提示信息 |
| `data` | object/array/null | 返回数据，失败时为 null |

### 1.3 状态码说明

| 状态码 | 说明 |
|--------|------|
| 200 | 成功 |
| 400 | 请求参数错误 |
| 401 | 未登录或登录已过期 |
| 404 | 资源不存在 |
| 500 | 服务器内部错误 |

### 1.4 请求格式

- `GET` 请求参数通过 URL Query 传递
- `POST` / `PUT` / `DELETE` 请求通过 JSON Body 传递参数
- 请求头需设置：`Content-Type: application/json`

---

## 2. 用户模块

### 2.1 用户注册

**请求方法**: `POST`

**URL**: `/api/users/register`

**请求参数**:

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| username | string | 是 | 用户名 |
| password | string | 是 | 密码（明文） |
| nickname | string | 否 | 昵称 |

**请求示例**:

```json
{
  "username": "stardust",
  "password": "123456",
  "nickname": "Stardust 用户"
}
```

**响应示例**:

```json
{
  "code": 200,
  "message": "注册成功",
  "data": {
    "id": 1,
    "username": "stardust",
    "nickname": "Stardust 用户",
    "avatar": "/images/avatar/user.jpg"
  }
}
```

**状态码说明**:

| 状态码 | 说明 |
|--------|------|
| 200 | 注册成功 |
| 400 | 参数错误（用户名或密码为空） |
| 500 | 用户名已存在 |

---

### 2.2 用户登录

**请求方法**: `POST`

**URL**: `/api/users/login`

**请求参数**:

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| username | string | 是 | 用户名 |
| password | string | 是 | 密码（明文） |

**请求示例**:

```json
{
  "username": "stardust",
  "password": "123456"
}
```

**响应示例**:

```json
{
  "code": 200,
  "message": "登录成功",
  "data": {
    "id": 1,
    "username": "stardust",
    "nickname": "Stardust 用户",
    "avatar": "/images/avatar/user.jpg",
    "phone": "13800138000",
    "email": "stardust@example.com"
  }
}
```

**状态码说明**:

| 状态码 | 说明 |
|--------|------|
| 200 | 登录成功 |
| 400 | 参数错误（用户名或密码为空） |
| 401 | 用户名或密码错误 |
| 404 | 用户不存在 |

---

### 2.3 获取用户信息

**请求方法**: `GET`

**URL**: `/api/users/{id}`

**路径参数**:

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 用户ID |

**请求示例**:

```
GET /api/users/1
```

**响应示例**:

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": 1,
    "username": "stardust",
    "nickname": "Stardust 用户",
    "avatar": "/images/avatar/user.jpg",
    "phone": "13800138000",
    "email": "stardust@example.com",
    "createdAt": "2024-06-15 10:00:00"
  }
}
```

**状态码说明**:

| 状态码 | 说明 |
|--------|------|
| 200 | 成功 |
| 404 | 用户不存在 |

---

### 2.4 用户退出登录

**请求方法**: `POST`

**URL**: `/api/users/logout`

**请求参数**: 无

**请求示例**:

```
POST /api/users/logout
```

**响应示例**:

```json
{
  "code": 200,
  "message": "退出成功",
  "data": null
}
```

**状态码说明**:

| 状态码 | 说明 |
|--------|------|
| 200 | 退出成功 |
| 401 | 未登录 |

---

## 3. 商品模块

### 3.1 商品列表

**请求方法**: `GET`

**URL**: `/api/products`

**查询参数**:

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| category | string | 否 | 分类编码(dress/top/bottom/shoes/bag/accessory) |
| isNew | boolean | 否 | 是否新品，true 仅返回新品 |
| isHot | boolean | 否 | 是否热销，true 仅返回热销商品 |
| keyword | string | 否 | 搜索关键词（匹配商品名称、品牌、描述） |
| page | number | 否 | 页码，默认 1 |
| size | number | 否 | 每页数量，默认 10 |

**请求示例**:

```
GET /api/products?category=dress&page=1&size=10
GET /api/products?isHot=true
GET /api/products?keyword=连衣裙
```

**响应示例**:

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "total": 6,
    "page": 1,
    "size": 10,
    "list": [
      {
        "id": 1,
        "name": "丝绸吊带连衣裙",
        "brand": "REVOLVE",
        "price": 1280.00,
        "originalPrice": 1680.00,
        "images": [
          "/images/products/1.jpg",
          "/images/products/1-2.jpg",
          "/images/products/1-3.jpg"
        ],
        "category": "dress",
        "shipping": "包邮",
        "stock": 28,
        "description": "采用 100% 桑蚕丝面料，垂坠感极佳。细吊带设计勾勒锁骨线条，及膝长度优雅百搭，适合约会与晚宴场景。",
        "tags": ["新品", "丝绸"],
        "isHot": false,
        "isNew": true
      }
    ]
  }
}
```

**状态码说明**:

| 状态码 | 说明 |
|--------|------|
| 200 | 成功 |
| 400 | 参数错误 |

---

### 3.2 商品详情

**请求方法**: `GET`

**URL**: `/api/products/{id}`

**路径参数**:

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 商品ID |

**请求示例**:

```
GET /api/products/1
```

**响应示例**:

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": 1,
    "name": "丝绸吊带连衣裙",
    "brand": "REVOLVE",
    "price": 1280.00,
    "originalPrice": 1680.00,
    "images": [
      "/images/products/1.jpg",
      "/images/products/1-2.jpg",
      "/images/products/1-3.jpg"
    ],
    "category": "dress",
    "shipping": "包邮",
    "stock": 28,
    "description": "采用 100% 桑蚕丝面料，垂坠感极佳。细吊带设计勾勒锁骨线条，及膝长度优雅百搭，适合约会与晚宴场景。",
    "tags": ["新品", "丝绸"],
    "isHot": false,
    "isNew": true
  }
}
```

**状态码说明**:

| 状态码 | 说明 |
|--------|------|
| 200 | 成功 |
| 404 | 商品不存在 |

---

### 3.3 商品分类列表

**请求方法**: `GET`

**URL**: `/api/products/categories`

**请求参数**: 无

**请求示例**:

```
GET /api/products/categories
```

**响应示例**:

```json
{
  "code": 200,
  "message": "success",
  "data": [
    { "id": "dress",     "name": "连衣裙", "icon": "👗" },
    { "id": "top",       "name": "上装",   "icon": "👚" },
    { "id": "bottom",    "name": "下装",   "icon": "👖" },
    { "id": "shoes",     "name": "鞋履",   "icon": "👠" },
    { "id": "bag",       "name": "包袋",   "icon": "👜" },
    { "id": "accessory", "name": "配饰",   "icon": "💍" }
  ]
}
```

**状态码说明**:

| 状态码 | 说明 |
|--------|------|
| 200 | 成功 |

---

## 4. 轮播图模块

### 4.1 获取轮播图列表

**请求方法**: `GET`

**URL**: `/api/banners`

**请求参数**: 无

**请求示例**:

```
GET /api/banners
```

**响应示例**:

```json
{
  "code": 200,
  "message": "success",
  "data": [
    {
      "id": 1,
      "image": "/images/banner/1.jpg",
      "title": "盛夏新品",
      "subtitle": "SUMMER EDIT",
      "link": "/category"
    },
    {
      "id": 2,
      "image": "/images/banner/2.jpg",
      "title": "热销榜单",
      "subtitle": "BEST SELLERS",
      "link": "/category"
    },
    {
      "id": 3,
      "image": "/images/banner/3.jpg",
      "title": "配饰精选",
      "subtitle": "ACCESSORIES",
      "link": "/category"
    },
    {
      "id": 4,
      "image": "/images/banner/4.jpg",
      "title": "鞋履专场",
      "subtitle": "FOOTWEAR",
      "link": "/category"
    }
  ]
}
```

**状态码说明**:

| 状态码 | 说明 |
|--------|------|
| 200 | 成功 |

---

## 5. 购物车模块

### 5.1 获取购物车列表

**请求方法**: `GET`

**URL**: `/api/cart/{userId}`

**路径参数**:

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| userId | number | 是 | 用户ID |

**请求示例**:

```
GET /api/cart/1
```

**响应示例**:

```json
{
  "code": 200,
  "message": "success",
  "data": [
    {
      "id": 1,
      "productId": 2,
      "quantity": 1,
      "selected": true,
      "product": {
        "id": 2,
        "name": "法式方领泡泡袖上衣",
        "brand": "FOR LOVE & LEMONS",
        "price": 680.00,
        "images": [
          "/images/products/2.jpg",
          "/images/products/2-2.jpg"
        ],
        "shipping": "包邮",
        "stock": 45
      }
    },
    {
      "id": 2,
      "productId": 7,
      "quantity": 2,
      "selected": true,
      "product": {
        "id": 7,
        "name": "碎花雪纺连衣裙",
        "brand": "REFORMATION",
        "price": 1180.00,
        "images": [
          "/images/products/7.jpg",
          "/images/products/7-2.jpg"
        ],
        "shipping": "包邮",
        "stock": 25
      }
    }
  ]
}
```

**状态码说明**:

| 状态码 | 说明 |
|--------|------|
| 200 | 成功 |
| 404 | 用户不存在 |

---

### 5.2 添加购物车

**请求方法**: `POST`

**URL**: `/api/cart`

**请求参数**:

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| userId | number | 是 | 用户ID |
| productId | number | 是 | 商品ID |
| quantity | number | 是 | 数量，默认 1 |

**请求示例**:

```json
{
  "userId": 1,
  "productId": 4,
  "quantity": 1
}
```

**响应示例**:

```json
{
  "code": 200,
  "message": "添加成功",
  "data": {
    "id": 4,
    "userId": 1,
    "productId": 4,
    "quantity": 1,
    "selected": true
  }
}
```

**状态码说明**:

| 状态码 | 说明 |
|--------|------|
| 200 | 添加成功 |
| 400 | 参数错误（商品ID或数量无效） |
| 404 | 商品不存在 |

---

### 5.3 修改购物车

**请求方法**: `PUT`

**URL**: `/api/cart/{id}`

**路径参数**:

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 购物车项ID |

**请求参数**:

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| quantity | number | 否 | 修改数量 |
| selected | boolean | 否 | 修改选中状态 |

**请求示例**:

```json
{
  "quantity": 3
}
```

**响应示例**:

```json
{
  "code": 200,
  "message": "修改成功",
  "data": {
    "id": 1,
    "userId": 1,
    "productId": 2,
    "quantity": 3,
    "selected": true
  }
}
```

**状态码说明**:

| 状态码 | 说明 |
|--------|------|
| 200 | 修改成功 |
| 400 | 参数错误 |
| 404 | 购物车项不存在 |

---

### 5.4 删除购物车项

**请求方法**: `DELETE`

**URL**: `/api/cart/{id}`

**路径参数**:

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 购物车项ID |

**请求示例**:

```
DELETE /api/cart/3
```

**响应示例**:

```json
{
  "code": 200,
  "message": "删除成功",
  "data": null
}
```

**状态码说明**:

| 状态码 | 说明 |
|--------|------|
| 200 | 删除成功 |
| 404 | 购物车项不存在 |

---

### 5.5 切换购物车项选中状态

**请求方法**: `PUT`

**URL**: `/api/cart/{id}/select`

**路径参数**:

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 购物车项ID |

**请求参数**:

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| selected | boolean | 是 | 选中状态，true 选中 / false 取消选中 |

**请求示例**:

```json
{
  "selected": true
}
```

**响应示例**:

```json
{
  "code": 200,
  "message": "修改成功",
  "data": {
    "id": 3,
    "userId": 1,
    "productId": 16,
    "quantity": 1,
    "selected": true
  }
}
```

**状态码说明**:

| 状态码 | 说明 |
|--------|------|
| 200 | 修改成功 |
| 400 | 参数错误 |
| 404 | 购物车项不存在 |

---

## 6. 订单模块

### 6.1 获取订单列表

**请求方法**: `GET`

**URL**: `/api/orders/{userId}`

**路径参数**:

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| userId | number | 是 | 用户ID |

**查询参数**:

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| status | string | 否 | 订单状态过滤(pending/shipping/review/after-sale/done) |

**请求示例**:

```
GET /api/orders/1
GET /api/orders/1?status=pending
```

**响应示例**:

```json
{
  "code": 200,
  "message": "success",
  "data": [
    {
      "id": 1,
      "orderNo": "202406230001",
      "status": "pending",
      "total": 1280.00,
      "date": "2024-06-23 10:00:00",
      "items": [
        {
          "productId": 1,
          "name": "丝绸吊带连衣裙",
          "price": 1280.00,
          "quantity": 1,
          "image": "/images/products/1.jpg"
        }
      ]
    },
    {
      "id": 2,
      "orderNo": "202406220002",
      "status": "shipping",
      "total": 4060.00,
      "date": "2024-06-22 14:00:00",
      "items": [
        {
          "productId": 4,
          "name": "尖头细跟高跟鞋",
          "price": 2380.00,
          "quantity": 1,
          "image": "/images/products/4.jpg"
        },
        {
          "productId": 5,
          "name": "迷你链条手提包",
          "price": 1680.00,
          "quantity": 1,
          "image": "/images/products/5.jpg"
        }
      ]
    }
  ]
}
```

**状态码说明**:

| 状态码 | 说明 |
|--------|------|
| 200 | 成功 |
| 404 | 用户不存在 |

---

### 6.2 创建订单

**请求方法**: `POST`

**URL**: `/api/orders`

**请求参数**:

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| userId | number | 是 | 用户ID |
| addressId | number | 是 | 收货地址ID |
| items | array | 是 | 订单项列表 |
| items[].productId | number | 是 | 商品ID |
| items[].quantity | number | 是 | 购买数量 |

**请求示例**:

```json
{
  "userId": 1,
  "addressId": 1,
  "items": [
    { "productId": 1, "quantity": 1 },
    { "productId": 6, "quantity": 2 }
  ]
}
```

**响应示例**:

```json
{
  "code": 200,
  "message": "订单创建成功",
  "data": {
    "id": 5,
    "orderNo": "202406230005",
    "userId": 1,
    "status": "pending",
    "total": 1920.00,
    "addressId": 1,
    "date": "2024-06-23 10:30:00",
    "items": [
      {
        "productId": 1,
        "name": "丝绸吊带连衣裙",
        "price": 1280.00,
        "quantity": 1,
        "image": "/images/products/1.jpg"
      },
      {
        "productId": 6,
        "name": "珍珠耳坠套装",
        "price": 320.00,
        "quantity": 2,
        "image": "/images/products/6.jpg"
      }
    ]
  }
}
```

**状态码说明**:

| 状态码 | 说明 |
|--------|------|
| 200 | 订单创建成功 |
| 400 | 参数错误（商品列表为空、库存不足等） |
| 404 | 用户或地址不存在 |

---

## 7. 地址模块

### 7.1 获取地址列表

**请求方法**: `GET`

**URL**: `/api/addresses/{userId}`

**路径参数**:

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| userId | number | 是 | 用户ID |

**请求示例**:

```
GET /api/addresses/1
```

**响应示例**:

```json
{
  "code": 200,
  "message": "success",
  "data": [
    {
      "id": 1,
      "name": "张小星",
      "phone": "13800138000",
      "detail": "上海市浦东新区世纪大道100号环球金融中心50楼5001室",
      "isDefault": true
    },
    {
      "id": 2,
      "name": "张小星",
      "phone": "13800138001",
      "detail": "北京市朝阳区建国路88号SOHO现代城A座2203室",
      "isDefault": false
    }
  ]
}
```

**状态码说明**:

| 状态码 | 说明 |
|--------|------|
| 200 | 成功 |
| 404 | 用户不存在 |

---

### 7.2 添加地址

**请求方法**: `POST`

**URL**: `/api/addresses`

**请求参数**:

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| userId | number | 是 | 用户ID |
| name | string | 是 | 收货人姓名 |
| phone | string | 是 | 收货人手机号 |
| detail | string | 是 | 详细地址 |
| isDefault | boolean | 否 | 是否设为默认地址，默认 false |

**请求示例**:

```json
{
  "userId": 1,
  "name": "李小红",
  "phone": "13900139000",
  "detail": "广州市天河区天河路385号太古汇25楼",
  "isDefault": false
}
```

**响应示例**:

```json
{
  "code": 200,
  "message": "添加成功",
  "data": {
    "id": 3,
    "name": "李小红",
    "phone": "13900139000",
    "detail": "广州市天河区天河路385号太古汇25楼",
    "isDefault": false
  }
}
```

**状态码说明**:

| 状态码 | 说明 |
|--------|------|
| 200 | 添加成功 |
| 400 | 参数错误（姓名/手机号/地址为空） |
| 404 | 用户不存在 |

---

### 7.3 修改地址

**请求方法**: `PUT`

**URL**: `/api/addresses/{id}`

**路径参数**:

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 地址ID |

**请求参数**:

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| name | string | 否 | 收货人姓名 |
| phone | string | 否 | 收货人手机号 |
| detail | string | 否 | 详细地址 |
| isDefault | boolean | 否 | 是否设为默认地址 |

**请求示例**:

```json
{
  "name": "张小星",
  "phone": "13800138088",
  "detail": "上海市浦东新区世纪大道100号环球金融中心50楼5001室",
  "isDefault": true
}
```

**响应示例**:

```json
{
  "code": 200,
  "message": "修改成功",
  "data": {
    "id": 1,
    "name": "张小星",
    "phone": "13800138088",
    "detail": "上海市浦东新区世纪大道100号环球金融中心50楼5001室",
    "isDefault": true
  }
}
```

**状态码说明**:

| 状态码 | 说明 |
|--------|------|
| 200 | 修改成功 |
| 400 | 参数错误 |
| 404 | 地址不存在 |

---

### 7.4 删除地址

**请求方法**: `DELETE`

**URL**: `/api/addresses/{id}`

**路径参数**:

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 地址ID |

**请求示例**:

```
DELETE /api/addresses/2
```

**响应示例**:

```json
{
  "code": 200,
  "message": "删除成功",
  "data": null
}
```

**状态码说明**:

| 状态码 | 说明 |
|--------|------|
| 200 | 删除成功 |
| 404 | 地址不存在 |

---

## 8. 消息模块

### 8.1 获取消息列表

**请求方法**: `GET`

**URL**: `/api/messages`

**查询参数**:

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| type | string | 否 | 消息类型过滤(shop/account/subscription) |

**请求示例**:

```
GET /api/messages
GET /api/messages?type=shop
```

**响应示例**:

```json
{
  "code": 200,
  "message": "success",
  "data": [
    {
      "id": 1,
      "type": "shop",
      "name": "Stardust 官方旗舰店",
      "avatar": "/images/avatar/shop.jpg",
      "preview": "【限时特惠】夏季新品上市，全场满 599 减 100，限时 3 天！",
      "time": "10:32",
      "unread": 2
    },
    {
      "id": 2,
      "type": "account",
      "name": "物流通知",
      "avatar": "/images/avatar/logistics.jpg",
      "preview": "您的订单 #20240623 已发货，顺丰速运 SF1234567890，预计明日送达。",
      "time": "昨天",
      "unread": 1
    },
    {
      "id": 3,
      "type": "subscription",
      "name": "REVOLVE 时尚志",
      "avatar": "/images/avatar/subscription.jpg",
      "preview": "本周穿搭灵感：法式慵懒风回归，5 套look教你穿出高级感。",
      "time": "昨天",
      "unread": 0
    },
    {
      "id": 4,
      "type": "shop",
      "name": "BY FAR 官方店",
      "avatar": "/images/avatar/byfar.jpg",
      "preview": "您关注的「迷你链条手提包」已补货，现在下单享会员专享价。",
      "time": "周一",
      "unread": 3
    },
    {
      "id": 5,
      "type": "account",
      "name": "客服小星",
      "avatar": "/images/avatar/service.jpg",
      "preview": "您好，关于您咨询的尺码问题，S 码胸围 84cm，建议您参考尺码表选择。",
      "time": "周一",
      "unread": 0
    },
    {
      "id": 6,
      "type": "subscription",
      "name": "新品速报",
      "avatar": "/images/avatar/news.jpg",
      "preview": "REFORMATION 春夏系列上新，碎花雪纺连衣裙限时 9 折。",
      "time": "06/20",
      "unread": 0
    },
    {
      "id": 7,
      "type": "shop",
      "name": "GANNI 旗舰店",
      "avatar": "/images/avatar/ganni.jpg",
      "preview": "感谢您的购买！邀请您评价「乐福鞋」，晒单可获 50 积分。",
      "time": "06/18",
      "unread": 0
    },
    {
      "id": 8,
      "type": "account",
      "name": "售后中心",
      "avatar": "/images/avatar/aftersale.jpg",
      "preview": "您的退货申请已通过，请将商品寄回至指定地址，退款将在签收后 3 个工作日到账。",
      "time": "06/15",
      "unread": 0
    }
  ]
}
```

**状态码说明**:

| 状态码 | 说明 |
|--------|------|
| 200 | 成功 |
| 400 | 参数错误（type 值不合法） |

---

### 8.2 标记消息已读

**请求方法**: `PUT`

**URL**: `/api/messages/{id}/read`

**路径参数**:

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 消息ID |

**请求参数**: 无

**请求示例**:

```
PUT /api/messages/1/read
```

**响应示例**:

```json
{
  "code": 200,
  "message": "标记成功",
  "data": {
    "id": 1,
    "type": "shop",
    "name": "Stardust 官方旗舰店",
    "avatar": "/images/avatar/shop.jpg",
    "preview": "【限时特惠】夏季新品上市，全场满 599 减 100，限时 3 天！",
    "time": "10:32",
    "unread": 0
  }
}
```

**状态码说明**:

| 状态码 | 说明 |
|--------|------|
| 200 | 标记成功 |
| 404 | 消息不存在 |

---

## 附录：数据模型

### 商品 (Product)

| 字段 | 类型 | 说明 |
|------|------|------|
| id | number | 商品ID |
| name | string | 商品名称 |
| brand | string | 品牌 |
| price | number | 售价 |
| originalPrice | number | 原价（可选） |
| images | string[] | 商品图片路径数组 |
| category | string | 分类编码 |
| shipping | string | 物流信息 |
| stock | number | 库存 |
| description | string | 商品描述 |
| tags | string[] | 标签（可选） |
| isHot | boolean | 是否热销 |
| isNew | boolean | 是否新品 |

### 订单 (Order)

| 字段 | 类型 | 说明 |
|------|------|------|
| id | number | 订单ID |
| orderNo | string | 订单号 |
| status | string | 订单状态(pending/shipping/review/after-sale/done) |
| total | number | 总金额 |
| date | string | 下单时间 |
| items | array | 订单项列表 |

### 订单状态说明

| 状态值 | 说明 |
|--------|------|
| pending | 待付款 |
| shipping | 待收货 |
| review | 待评价 |
| after-sale | 退货售后 |
| done | 已完成 |

### 消息类型说明

| 类型值 | 说明 |
|--------|------|
| shop | 店铺消息 |
| account | 消息号 |
| subscription | 订阅号 |
