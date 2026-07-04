import { get, post, put, del } from './request'
import type { Product } from '@/types'

// 后端 ProductVO 字段为 categoryId，前端 Product 使用 category，这里做兼容映射
function normalizeProduct(p: any): Product {
  if (!p) return p
  return { ...p, category: p.category ?? p.categoryId }
}

function normalizeProducts(list: any[]): Product[] {
  return (list || []).map(normalizeProduct)
}

// 用户
export const userApi = {
  register: (data: { username: string; password: string; avatar?: string }) =>
    post('/users/register', data),
  login: (data: { username: string; password: string }) =>
    post('/users/login', data),
  getUser: (id: number) => get(`/users/${id}`),
  logout: () => post('/users/logout'),
}

// 商品
export const productApi = {
  list: (params?: {
    category?: string
    isNew?: boolean
    isHot?: boolean
    keyword?: string
  }) => get('/products', { params }).then(normalizeProducts),
  detail: (id: number) => get(`/products/${id}`).then(normalizeProduct),
  categories: () => get('/products/categories'),
}

// 轮播图
export const bannerApi = {
  list: () => get('/banners'),
}

// 购物车
export const cartApi = {
  list: (userId: number) => get(`/cart/${userId}`),
  add: (data: { userId: number; productId: number; quantity: number }) =>
    post('/cart', data),
  update: (id: number, data: { quantity: number }) => put(`/cart/${id}`, data),
  remove: (id: number) => del(`/cart/${id}`),
  // 后端 select 接口使用 @RequestParam 接收 selected，故通过 query 传递
  select: (id: number, selected: boolean) =>
    put(`/cart/${id}/select`, undefined, { params: { selected } }),
}

// 订单
export const orderApi = {
  list: (userId: number) => get(`/orders/${userId}`),
  detail: (id: number) => get(`/orders/detail/${id}`),
  create: (data: {
    userId: number
    items: { productId: number; quantity: number }[]
    total: number
    addressId?: number
  }) => post('/orders', data),
  updateStatus: (id: number, status: string) =>
    put(`/orders/${id}/status`, undefined, { params: { status } }),
  pay: (id: number, paymentMethod: string, addressId?: number) =>
    put(`/orders/${id}/pay`, undefined, { params: { paymentMethod, addressId } }),
  delete: (id: number) => del(`/orders/${id}`),
}

// 退货/售后
export const refundApi = {
  create: (data: { orderId: number; userId: number; reason: string; description?: string }) =>
    post('/refunds', data),
  getByOrderId: (orderId: number) => get(`/refunds/order/${orderId}`),
  cancel: (orderId: number) => put(`/refunds/cancel/${orderId}`),
}

// 评价
export const reviewApi = {
  create: (data: { orderId: number; userId: number; rating: number; content: string }) =>
    post('/reviews', data),
  listByProduct: (productId: number) => get(`/reviews/product/${productId}`),
  listByOrder: (orderId: number) => get(`/reviews/order/${orderId}`),
}

// 地址
export const addressApi = {
  list: (userId: number) => get(`/addresses/${userId}`),
  add: (data: any) => post('/addresses', data),
  update: (id: number, data: any) => put(`/addresses/${id}`, data),
  remove: (id: number) => del(`/addresses/${id}`),
}

// 消息
export const messageApi = {
  list: () => get('/messages'),
  read: (id: number) => put(`/messages/${id}/read`),
}
