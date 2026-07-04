## 1. 架构设计

```mermaid
flowchart TD
    subgraph "前端层"
        "Vue3 App" --> "Vue Router"
        "Vue3 App" --> "Pinia 状态管理"
        "Vue3 App" --> "Axios 数据请求"
    end
    subgraph "数据层"
        "本地 Mock 数据" --> "商品数据 JSON"
        "本地 Mock 数据" --> "图片资源"
    end
    subgraph "资源层"
        "图片资源文件夹" --> "商品图"
        "图片资源文件夹" --> "轮播图"
        "图片资源文件夹" --> "图标"
    end
    "前端层" --> "数据层"
    "前端层" --> "资源层"
```

## 2. 技术说明
- 前端框架：Vue@3 + Vue Router@4 + Pinia
- 构建工具：Vite
- 样式方案：原生 CSS + CSS 变量（移动端优先）
- HTTP 请求：Axios（用于图片下载脚本）
- 数据来源：本地 Mock JSON 数据，无需后端
- 图片资源：本地下载存储于 `public/images/` 目录

## 3. 路由定义
| 路由 | 用途 |
|------|------|
| `/` | 首页（搜索、轮播、功能区、商品展示） |
| `/category` | 分类页面（左菜单+右列表联动） |
| `/detail/:id` | 商品详情页 |
| `/message` | 消息页面 |
| `/cart` | 购物车页面 |
| `/mine` | 我的页面 |
| `/search` | 搜索结果页 |
| `/orders` | 我的订单页 |
| `/address` | 收货地址页 |
| `/help` | 我的帮助页 |

## 4. API 定义
本项目为纯前端 Mock，无后端 API。数据通过本地 JSON 文件加载。

### 4.1 数据结构定义

```typescript
// 商品数据
interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: string;
  shipping: string;
  stock: number;
  description: string;
  tags?: string[];
}

// 购物车项
interface CartItem {
  productId: number;
  quantity: number;
  selected: boolean;
}

// 消息项
interface Message {
  id: number;
  type: 'shop' | 'account' | 'subscription';
  name: string;
  avatar: string;
  preview: string;
  time: string;
  unread: number;
}

// 用户信息
interface User {
  username: string;
  avatar: string;
  isLoggedIn: boolean;
}
```

## 5. 服务器架构
本项目无后端服务器，为纯前端应用。

## 6. 数据模型

### 6.1 数据模型关系

```mermaid
erDiagram
    Product ||--o{ CartItem : "加入购物车"
    Product ||--o{ Order : "生成订单"
    User ||--o{ Order : "拥有订单"
    User ||--o{ Address : "拥有地址"
    Product {
        number id PK
        string name
        string brand
        number price
        string category
        number stock
    }
    CartItem {
        number productId FK
        number quantity
        boolean selected
    }
    Order {
        number id PK
        string username FK
        number total
        string status
    }
    User {
        string username PK
        string avatar
        boolean isLoggedIn
    }
    Address {
        number id PK
        string username FK
        string detail
    }
```

### 6.2 数据初始化
- 商品数据：`src/data/products.json` 包含 30+ 商品，覆盖服装、鞋履、配饰等分类
- 消息数据：`src/data/messages.json` 包含店铺、消息号、订阅号消息
- 用户数据：Pinia store 默认登录态用户 "Stardust 用户"
- 图片资源：通过下载脚本获取并存储于 `public/images/`
