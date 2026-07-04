<script setup lang="ts">
import { ref, computed, onMounted, onActivated } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ChevronLeft, CheckCircle, MapPin, ChevronRight } from 'lucide-vue-next'
import { orderApi, addressApi } from '@/api'
import { useUserStore } from '@/stores/user'
import { useCartStore } from '@/stores/cart'
import Toast from '@/components/Toast.vue'
import type { Address } from '@/types'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()
const cartStore = useCartStore()

const orderId = ref(Number(route.query.orderId) || 0)
const amount = ref(Number(route.query.amount) || 0)
const isBuyNow = ref(route.query.buyNow === '1')
const productId = ref(Number(route.query.productId) || 0)
const productName = ref((route.query.productName as string) || '')
const method = ref<'wechat' | 'alipay' | ''>('')
const paying = ref(false)
const paid = ref(false)
const toastVisible = ref(false)
const toastMsg = ref('')

// 收货地址
const addresses = ref<Address[]>([])
const selectedAddress = ref<Address | null>(null)

function showToast(msg: string) {
  toastMsg.value = msg
  toastVisible.value = true
}

function selectMethod(m: 'wechat' | 'alipay') {
  method.value = m
}

// 仅展示用，生成带角分格式的金额
const displayAmount = computed(() => amount.value.toFixed(2))

// 地址本地存储 key（与 Address.vue 一致）
function addrStorageKey() {
  return `stardust_addresses_${userStore.userId || 0}`
}

function loadLocalAddresses(): Address[] {
  try {
    const raw = localStorage.getItem(addrStorageKey())
    if (raw) return JSON.parse(raw)
  } catch { /* 忽略 */ }
  return []
}

// 加载收货地址
async function loadAddresses() {
  const uid = userStore.userId || 1
  try {
    const data = await addressApi.list(uid)
    addresses.value = data && data.length ? data : loadLocalAddresses()
  } catch {
    addresses.value = loadLocalAddresses()
  }
  // 默认选中默认地址，没有默认选第一个
  const def = addresses.value.find((a) => a.isDefault)
  selectedAddress.value = def || addresses.value[0] || null
}

onMounted(() => {
  loadAddresses()
})

onActivated(() => {
  loadAddresses()
})

// 跳转地址管理页
function goAddress() {
  router.push({ path: '/address', query: { from: 'payment' } })
}

async function handlePay() {
  if (!selectedAddress.value) {
    showToast('请先添加收货地址')
    return
  }
  if (!method.value) {
    showToast('请选择支付方式')
    return
  }
  paying.value = true

  // 立即购买流程：先创建订单
  if (isBuyNow.value && !orderId.value) {
    try {
      const order = await orderApi.create({
        userId: userStore.userId || 1,
        items: [{ productId: productId.value, quantity: 1 }],
        total: amount.value,
        addressId: selectedAddress.value?.id,
      })
      orderId.value = order.id
    } catch {
      // 后端不可用时生成临时订单号
      orderId.value = Date.now()
    }
  }

  // 模拟支付处理
  await new Promise((r) => setTimeout(r, 1500))
  paying.value = false
  paid.value = true

  // 支付成功：更新订单状态为待收货并记录支付方式和收货地址
  if (orderId.value) {
    try {
      await orderApi.pay(orderId.value, method.value, selectedAddress.value?.id)
    } catch { /* 后端不可用时忽略 */ }
  }

  // 清空已选购物车商品
  if (route.query.fromCart) {
    cartStore.selectedItems.forEach((i) => cartStore.removeItem(i.productId))
  }
}

function goHome() {
  router.replace('/')
}
</script>

<template>
  <div class="payment-page">
    <!-- 支付成功页不显示返回按钮 -->
    <header v-if="!paid" class="payment-header">
      <span class="back-btn" @click="router.back()">
        <ChevronLeft :size="22" />
      </span>
      <span class="header-title font-display">确认支付</span>
      <span class="header-right"></span>
    </header>

    <!-- 支付成功 -->
    <div v-if="paid" class="success-section">
      <div class="success-icon">
        <CheckCircle :size="72" color="#4a7c59" />
      </div>
      <h2 class="success-title">支付成功</h2>
      <p class="success-amount">¥{{ displayAmount }}</p>
      <p class="success-hint">订单 {{ orderId }} 已支付，我们将尽快为您发货</p>
      <button class="success-btn" @click="goHome">返回首页</button>
      <button class="success-btn outline" @click="router.replace('/orders')">查看订单</button>
    </div>

    <!-- 支付中 -->
    <template v-else>
      <!-- 收货地址 -->
      <div class="address-section" @click="goAddress">
        <template v-if="selectedAddress">
          <div class="addr-left">
            <MapPin :size="20" color="var(--color-gold)" />
            <div class="addr-info">
              <div class="addr-name-row">
                <span class="addr-name">{{ selectedAddress.name }}</span>
                <span class="addr-phone">{{ selectedAddress.phone }}</span>
              </div>
              <p class="addr-detail">{{ selectedAddress.detail }}</p>
            </div>
          </div>
          <ChevronRight :size="18" color="var(--color-muted)" />
        </template>
        <template v-else>
          <div class="addr-empty">
            <MapPin :size="20" color="var(--color-muted)" />
            <span>请添加收货地址</span>
          </div>
          <ChevronRight :size="18" color="var(--color-muted)" />
        </template>
      </div>

      <div class="amount-section">
        <p class="amount-label">支付金额</p>
        <p class="amount-value">¥{{ displayAmount }}</p>
        <p class="order-hint" v-if="orderId">订单号：{{ orderId }}</p>
        <p class="order-hint" v-else-if="isBuyNow && productName">商品：{{ productName }}</p>
      </div>

      <div class="method-section">
        <p class="section-label">选择支付方式</p>
        <div
          class="method-item"
          :class="{ active: method === 'wechat' }"
          @click="selectMethod('wechat')"
        >
          <div class="method-left">
            <span class="method-icon wechat">微信</span>
            <span class="method-name">微信支付</span>
          </div>
          <span class="method-check" :class="{ checked: method === 'wechat' }"></span>
        </div>
        <div
          class="method-item"
          :class="{ active: method === 'alipay' }"
          @click="selectMethod('alipay')"
        >
          <div class="method-left">
            <span class="method-icon alipay">支</span>
            <span class="method-name">支付宝</span>
          </div>
          <span class="method-check" :class="{ checked: method === 'alipay' }"></span>
        </div>
      </div>

      <div class="pay-btn-wrapper">
        <button
          class="pay-btn"
          :disabled="!method || paying"
          @click="handlePay"
        >
          <template v-if="paying">
            <span class="spinner"></span> 支付中…
          </template>
          <template v-else>
            {{ method === 'wechat' ? '微信支付' : method === 'alipay' ? '支付宝支付' : '确认支付' }} ¥{{ displayAmount }}
          </template>
        </button>
      </div>
    </template>

    <Toast v-model:visible="toastVisible" :message="toastMsg" />
  </div>
</template>

<style scoped>
.payment-page {
  min-height: 100vh;
  background: var(--color-paper);
}
.payment-header {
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
  cursor: pointer;
  width: 32px;
}
.header-title {
  font-size: 17px;
  font-weight: 600;
}
.header-right {
  width: 32px;
}

/* 收货地址 */
.address-section {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff;
  margin: 12px;
  border-radius: 16px;
  padding: 16px;
  cursor: pointer;
  transition: background 0.15s;
}
.address-section:active {
  background: #faf8f5;
}
.addr-left {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  flex: 1;
  min-width: 0;
}
.addr-info {
  flex: 1;
  min-width: 0;
}
.addr-name-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 4px;
}
.addr-name {
  font-size: 15px;
  font-weight: 600;
}
.addr-phone {
  font-size: 13px;
  color: var(--color-muted);
}
.addr-detail {
  font-size: 13px;
  color: #555;
  margin: 0;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.addr-empty {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: var(--color-muted);
}

/* 金额区域 */
.amount-section {
  text-align: center;
  padding: 36px 0 28px;
  background: #fff;
  margin: 12px;
  border-radius: 16px;
}
.amount-label {
  font-size: 13px;
  color: var(--color-muted);
  margin: 0 0 8px;
}
.amount-value {
  font-size: 40px;
  font-weight: 700;
  color: #c8443a;
  margin: 0;
  font-family: 'Playfair Display', serif;
}
.order-hint {
  font-size: 12px;
  color: var(--color-muted);
  margin: 8px 0 0;
}

/* 支付方式 */
.method-section {
  background: #fff;
  margin: 0 12px;
  border-radius: 16px;
  padding: 16px;
}
.section-label {
  font-size: 14px;
  font-weight: 600;
  margin: 0 0 14px;
  color: var(--color-ink);
}
.method-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 0;
  border-bottom: 1px solid var(--color-line);
  cursor: pointer;
  transition: background 0.15s;
}
.method-item:last-child {
  border-bottom: none;
}
.method-item.active {
  background: #faf8f5;
  margin: 0 -16px;
  padding: 14px 16px;
}
.method-left {
  display: flex;
  align-items: center;
  gap: 12px;
}
.method-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 700;
  color: #fff;
}
.method-icon.wechat {
  background: #07c160;
}
.method-icon.alipay {
  background: #1677ff;
}
.method-name {
  font-size: 15px;
  font-weight: 500;
}
.method-check {
  width: 20px;
  height: 20px;
  border: 2px solid var(--color-line);
  border-radius: 50%;
  transition: all 0.2s;
}
.method-check.checked {
  background: var(--color-ink);
  border-color: var(--color-ink);
}
.method-check.checked::after {
  content: '';
  display: block;
  width: 5px;
  height: 10px;
  border: solid #fff;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg) translate(4px, -1px);
}

/* 支付按钮 */
.pay-btn-wrapper {
  padding: 24px 16px;
}
.pay-btn {
  width: 100%;
  height: 48px;
  background: #1a1a1a;
  color: #fff;
  border: none;
  border-radius: 24px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: opacity 0.2s;
}
.pay-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.spinner {
  width: 18px;
  height: 18px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}
@keyframes spin {
  to { transform: rotate(360deg); }
}

/* 成功 */
.success-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 60px 24px;
}
.success-icon {
  margin-bottom: 20px;
}
.success-title {
  font-size: 22px;
  font-weight: 700;
  margin: 0 0 8px;
  color: #4a7c59;
}
.success-amount {
  font-size: 32px;
  font-weight: 700;
  color: var(--color-ink);
  margin: 0 0 16px;
  font-family: 'Playfair Display', serif;
}
.success-hint {
  font-size: 13px;
  color: var(--color-muted);
  margin: 0 0 32px;
  text-align: center;
}
.success-btn {
  width: 200px;
  height: 44px;
  background: #1a1a1a;
  color: #fff;
  border: none;
  border-radius: 22px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
  margin-bottom: 10px;
}
.success-btn.outline {
  background: transparent;
  color: var(--color-ink);
  border: 1px solid var(--color-line);
}
</style>
