// 商品数据类型
export interface Product {
  id: number
  name: string
  brand: string
  price: number
  originalPrice?: number
  images: string[]
  category: string
  shipping: string
  stock: number
  description: string
  tags?: string[]
  isHot?: boolean
  isNew?: boolean
}

// 购物车项
export interface CartItem {
  id?: number
  userId?: number
  productId: number
  quantity: number
  selected: boolean
}

// 消息项
export interface Message {
  id: number
  type: 'shop' | 'account' | 'subscription'
  name: string
  avatar: string
  preview: string
  time: string
  unread: number
}

// 用户信息
export interface User {
  username: string
  avatar: string
  isLoggedIn: boolean
}

// 订单
export interface Order {
  id: number
  orderNo?: string
  items: { productId: number; name: string; price: number; quantity: number; image: string }[]
  total: number
  status: 'pending' | 'shipping' | 'review' | 'after-sale' | 'done'
  statusText?: string
  date: string
}

// 收货地址
export interface Address {
  id: number
  name: string
  phone: string
  detail: string
  isDefault: boolean
}

// 分类
export interface Category {
  id: string
  name: string
  icon: string
}
