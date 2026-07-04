<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ChevronLeft, Minus, Plus, Trash2 } from 'lucide-vue-next'
import { useCartStore } from '@/stores/cart'
import { useUserStore } from '@/stores/user'
import { orderApi } from '@/api'
import Toast from '@/components/Toast.vue'
import { ref } from 'vue'

const router = useRouter()
const cartStore = useCartStore()
const userStore = useUserStore()

const toastVisible = ref(false)
const toastMsg = ref('')
const checkingOut = ref(false)

function showToast(msg: string) {
  toastMsg.value = msg
  toastVisible.value = true
}

// 加载购物车
onMounted(() => {
  const uid = userStore.userId || 1
  cartStore.loadCart(uid)
})

// 购物车商品详情合并
const cartList = computed(() =>
  cartStore.items.map((item) => {
    const product = cartStore.getProductSync(item.productId)
    return { ...item, product }
  }).filter((i) => i.product),
)

// 运费（包邮）
const shipping = computed(() => 0)
const subtotal = computed(() => cartStore.totalPrice)

function removeItem(id: number) {
  cartStore.removeItem(id)
  showToast('已删除')
}

async function checkout() {
  if (cartStore.selectedCount === 0) {
    showToast('请选择要结算的商品')
    return
  }
  checkingOut.value = true
  try {
    // 创建订单
    const order = await orderApi.create({
      userId: userStore.userId || 1,
      items: cartStore.selectedItems.map((i) => ({
        productId: i.productId,
        quantity: i.quantity,
      })),
      total: subtotal.value,
    })
    // 跳转到支付页
    router.push({
      path: '/payment',
      query: { orderId: order.id, amount: subtotal.value, fromCart: '1' },
    })
  } catch {
    // 后端不可用时直接跳转
    router.push({
      path: '/payment',
      query: { orderId: Date.now(), amount: subtotal.value, fromCart: '1' },
    })
  } finally {
    checkingOut.value = false
  }
}
</script>

<template>
  <div class="cart-page">
    <header class="cart-header">
      <span class="back-btn" @click="router.push('/')">
        <ChevronLeft :size="22" />
      </span>
      <span class="header-title font-display">购物车</span>
      <span class="header-count">共 {{ cartStore.totalCount }} 件</span>
    </header>

    <div v-if="cartList.length" class="cart-list">
      <div v-for="item in cartList" :key="item.productId" class="cart-item">
        <label class="check-wrap" @click.prevent="cartStore.toggleSelect(item.productId)">
          <span class="checkbox" :class="{ checked: item.selected }"></span>
        </label>
        <img :src="item.product!.images[0]" :alt="item.product!.name" class="item-img" @click="router.push(`/detail/${item.productId}`)" />
        <div class="item-info">
          <p class="item-brand">{{ item.product!.brand }}</p>
          <p class="item-name">{{ item.product!.name }}</p>
          <div class="item-bottom">
            <span class="item-price">¥{{ item.product!.price }}</span>
            <div class="qty-control">
              <span class="qty-btn" @click="cartStore.decrement(item.productId)">
                <Minus :size="13" />
              </span>
              <span class="qty-num">{{ item.quantity }}</span>
              <span class="qty-btn" @click="cartStore.increment(item.productId)">
                <Plus :size="13" />
              </span>
            </div>
            <span class="del-btn" @click="removeItem(item.productId)">
              <Trash2 :size="15" />
            </span>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="cart-empty">
      <div class="empty-icon">🛍️</div>
      <p class="empty-text">购物车还是空的</p>
      <button class="go-shop" @click="router.push('/category')">去逛逛</button>
    </div>

    <div v-if="cartList.length" class="cart-footer">
    <div class="footer-summary">
      <div class="summary-row">
        <span class="summary-label">商品小计</span>
        <span class="summary-value">¥{{ subtotal }}</span>
      </div>
      <div class="summary-row">
        <span class="summary-label">运费</span>
        <span class="summary-value free">包邮</span>
      </div>
      <div class="summary-row total">
        <span class="summary-label">合计</span>
        <span class="summary-value grand">¥{{ subtotal }}</span>
      </div>
    </div>
    <div class="footer-bar">
      <label class="check-all" @click.prevent="cartStore.toggleSelectAll()">
        <span class="checkbox" :class="{ checked: cartStore.isAllSelected }"></span>
        <span>全选</span>
      </label>
      <button class="checkout-btn" :disabled="checkingOut" @click="checkout">
        {{ checkingOut ? '处理中…' : `去付款(${cartStore.selectedCount})` }}
      </button>
    </div>
  </div>

    <div v-if="cartList.length" class="bottom-spacer"></div>
    <Toast v-model:visible="toastVisible" :message="toastMsg" />
  </div>
</template>

<style scoped>
.cart-page {
  min-height: 100vh;
  background: var(--color-paper);
}
.cart-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: rgba(250, 248, 245, 0.96);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--color-line);
}
.back-btn {
  display: flex;
  align-items: center;
  cursor: pointer;
  width: 32px;
}
.header-title {
  font-size: 17px;
  font-weight: 600;
}
.header-count {
  font-size: 12px;
  color: var(--color-muted);
}
.cart-list {
  padding: 12px 16px;
}
.cart-item {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #fff;
  border-radius: 12px;
  padding: 12px;
  margin-bottom: 10px;
}
.check-wrap {
  cursor: pointer;
  flex-shrink: 0;
}
.checkbox {
  display: inline-block;
  width: 20px;
  height: 20px;
  border: 1.5px solid var(--color-line);
  border-radius: 50%;
  position: relative;
  transition: all 0.2s;
}
.checkbox.checked {
  background: var(--color-ink);
  border-color: var(--color-ink);
}
.checkbox.checked::after {
  content: '';
  position: absolute;
  left: 6px;
  top: 2px;
  width: 5px;
  height: 10px;
  border: solid #fff;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}
.item-img {
  width: 80px;
  height: 100px;
  object-fit: cover;
  border-radius: 8px;
  background: var(--color-mist);
  cursor: pointer;
  flex-shrink: 0;
}
.item-info {
  flex: 1;
  min-width: 0;
}
.item-brand {
  font-size: 10px;
  color: var(--color-muted);
  letter-spacing: 1px;
  margin: 0 0 2px;
  text-transform: uppercase;
}
.item-name {
  font-size: 13px;
  margin: 0 0 12px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.item-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.item-price {
  font-size: 15px;
  font-weight: 600;
  color: #c8443a;
}
.qty-control {
  display: flex;
  align-items: center;
  gap: 0;
  border: 1px solid var(--color-line);
  border-radius: 4px;
  overflow: hidden;
}
.qty-btn {
  width: 26px;
  height: 26px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: var(--color-ink);
  background: var(--color-mist);
}
.qty-num {
  min-width: 32px;
  text-align: center;
  font-size: 13px;
}
.del-btn {
  color: var(--color-muted);
  cursor: pointer;
  display: flex;
  align-items: center;
}
.cart-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 100px 0;
}
.empty-icon {
  font-size: 60px;
}
.empty-text {
  font-size: 14px;
  color: var(--color-muted);
  margin: 16px 0 20px;
}
.go-shop {
  padding: 8px 28px;
  background: var(--color-ink);
  color: #fff;
  border: none;
  border-radius: 20px;
  font-size: 13px;
  cursor: pointer;
  font-family: inherit;
}
.cart-footer {
  position: fixed;
  bottom: 60px;
  left: 0;
  right: 0;
  max-width: 480px;
  margin: 0 auto;
  background: rgba(250, 248, 245, 0.98);
  backdrop-filter: blur(12px);
  border-top: 1px solid var(--color-line);
  z-index: 99;
}
.footer-summary {
  padding: 10px 16px;
  border-bottom: 1px solid var(--color-line);
}
.summary-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 3px 0;
}
.summary-label {
  font-size: 12px;
  color: var(--color-muted);
}
.summary-value {
  font-size: 13px;
  font-weight: 600;
}
.summary-value.free {
  color: #4a7c59;
}
.summary-row.total .summary-label {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-ink);
}
.summary-value.grand {
  font-size: 18px;
  font-weight: 700;
  color: #c8443a;
}
.footer-bar {
  display: flex;
  align-items: center;
  padding: 0 16px;
  height: 52px;
  gap: 12px;
}
.check-all {
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  font-size: 13px;
}
.checkout-btn {
  flex: 1;
  height: 40px;
  background: var(--color-ink);
  color: #fff;
  border: none;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
  transition: opacity 0.2s;
}
.checkout-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.bottom-spacer {
  height: 220px;
}
</style>
