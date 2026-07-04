import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { CartItem, Product } from '@/types'
import { cartApi, productApi } from '@/api'
import { fetchProducts, getProductById } from '@/data/products'

export const useCartStore = defineStore('cart', () => {
  // 购物车列表
  const items = ref<CartItem[]>([])
  const userId = ref<number | null>(null)
  // 商品信息缓存
  const productsCache = ref<Map<number, Product>>(new Map())

  // 加载商品缓存（带本地兜底）
  async function loadProductsCache() {
    try {
      const list = await fetchProducts()
      list.forEach((p) => productsCache.value.set(p.id, p))
    } catch {
      // fetchProducts 已有本地兜底，此处不会进入
    }
  }

  // 查询商品信息（优先缓存，缺失时本地兜底）
  async function getProduct(productId: number): Promise<Product | undefined> {
    if (productsCache.value.has(productId)) return productsCache.value.get(productId)
    try {
      const p = await productApi.detail(productId)
      if (p) productsCache.value.set(p.id, p)
      return p
    } catch {
      return getProductById(productId)
    }
  }

  // 同步获取商品信息（仅从缓存）
  function getProductSync(productId: number): Product | undefined {
    return productsCache.value.get(productId)
  }

  // 加载购物车
  async function loadCart(uid: number) {
    userId.value = uid
    await loadProductsCache()
    try {
      items.value = await cartApi.list(uid)
    } catch {
      // 后端不可用时保留已有数据，不清空
      if (items.value.length === 0) {
        items.value = []
      }
    }
  }

  // 购物车商品数量
  const totalCount = computed(() =>
    items.value.reduce((sum, item) => sum + item.quantity, 0),
  )

  // 已选商品
  const selectedItems = computed(() => items.value.filter((i) => i.selected))

  // 已选商品数量
  const selectedCount = computed(() =>
    selectedItems.value.reduce((sum, item) => sum + item.quantity, 0),
  )

  // 合计金额
  const totalPrice = computed(() =>
    selectedItems.value.reduce((sum, item) => {
      const product = getProductSync(item.productId)
      return sum + (product ? product.price * item.quantity : 0)
    }, 0),
  )

  // 是否全选
  const isAllSelected = computed(
    () => items.value.length > 0 && items.value.every((i) => i.selected),
  )

  // 加入购物车
  async function addToCart(productId: number, quantity = 1) {
    if (!userId.value) {
      // 未登录：本地操作
      const existing = items.value.find((i) => i.productId === productId)
      if (existing) existing.quantity += quantity
      else items.value.push({ productId, quantity, selected: true })
      return
    }
    try {
      await cartApi.add({ userId: userId.value, productId, quantity })
      await loadCart(userId.value)
    } catch {
      const existing = items.value.find((i) => i.productId === productId)
      if (existing) existing.quantity += quantity
      else items.value.push({ productId, quantity, selected: true })
    }
  }

  // 移除商品
  async function removeItem(productId: number) {
    const item = items.value.find((i) => i.productId === productId)
    if (!item) return
    if (item.id && userId.value) {
      try {
        await cartApi.remove(item.id)
      } catch {
        /* 忽略，继续本地移除 */
      }
    }
    const idx = items.value.findIndex((i) => i.productId === productId)
    if (idx > -1) items.value.splice(idx, 1)
  }

  // 数量 +1
  async function increment(productId: number) {
    const item = items.value.find((i) => i.productId === productId)
    if (!item) return
    if (item.id && userId.value) {
      try {
        await cartApi.update(item.id, { quantity: item.quantity + 1 })
      } catch {
        /* 忽略，继续本地更新 */
      }
    }
    item.quantity++
  }

  // 数量 -1
  async function decrement(productId: number) {
    const item = items.value.find((i) => i.productId === productId)
    if (!item || item.quantity <= 1) return
    if (item.id && userId.value) {
      try {
        await cartApi.update(item.id, { quantity: item.quantity - 1 })
      } catch {
        /* 忽略，继续本地更新 */
      }
    }
    item.quantity--
  }

  // 切换选中
  async function toggleSelect(productId: number) {
    const item = items.value.find((i) => i.productId === productId)
    if (!item) return
    if (item.id && userId.value) {
      try {
        await cartApi.select(item.id, !item.selected)
      } catch {
        /* 忽略，继续本地更新 */
      }
    }
    item.selected = !item.selected
  }

  // 全选/取消全选
  async function toggleSelectAll() {
    const target = !isAllSelected.value
    for (const i of items.value) {
      if (i.id && userId.value) {
        try {
          await cartApi.select(i.id, target)
        } catch {
          /* 忽略 */
        }
      }
      i.selected = target
    }
  }

  // 清空购物车
  function clearCart() {
    items.value = []
  }

  return {
    items,
    userId,
    totalCount,
    selectedItems,
    selectedCount,
    totalPrice,
    isAllSelected,
    loadCart,
    getProduct,
    getProductSync,
    addToCart,
    removeItem,
    increment,
    decrement,
    toggleSelect,
    toggleSelectAll,
    clearCart,
  }
})
