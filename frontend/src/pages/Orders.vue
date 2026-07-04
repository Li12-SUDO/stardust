<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ChevronLeft, Star, X } from 'lucide-vue-next'
import { orderApi, reviewApi } from '@/api'
import { useUserStore } from '@/stores/user'
import Toast from '@/components/Toast.vue'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const toastVisible = ref(false)
const toastMsg = ref('')

function showToast(msg: string) {
  toastMsg.value = msg
  toastVisible.value = true
}

const tabs = [
  { key: 'all', label: '全部' },
  { key: 'pending', label: '待付款' },
  { key: 'shipping', label: '待收货' },
  { key: 'review', label: '待评价' },
  { key: 'after-sale', label: '退货/售后' },
]
const activeTab = ref((route.query.status as string) || 'all')

const statusMap: Record<string, string> = {
  pending: '待付款',
  shipping: '待收货',
  review: '待评价',
  'after-sale': '退货/售后',
  done: '已完成',
}

const orders = ref<any[]>([])

async function loadOrders() {
  const uid = userStore.userId || 1
  try {
    const data = await orderApi.list(uid)
    orders.value = (data || []).map((o: any) => ({
      ...o,
      statusText: statusMap[o.status] || o.status,
      date: o.createdAt || o.created_at || '',
    }))
  } catch {
    orders.value = []
  }
}

onMounted(loadOrders)

const filtered = computed(() => {
  if (activeTab.value === 'all') return orders.value
  return orders.value.filter((o) => o.status === activeTab.value)
})

function goPay(order: any) {
  router.push({ path: '/payment', query: { orderId: order.id, amount: order.totalAmount } })
}

// 确认收货 → 待评价
async function confirmReceive(order: any) {
  try {
    await orderApi.updateStatus(order.id, 'review')
  } catch { /* 后端不可用时本地更新 */ }
  order.status = 'review'
  order.statusText = '待评价'
  showToast('已确认收货')
}

// 评价弹窗
const reviewVisible = ref(false)
const reviewingOrder = ref<any>(null)
const rating = ref(5)
const reviewContent = ref('')

function openReview(order: any) {
  reviewingOrder.value = order
  rating.value = 5
  reviewContent.value = ''
  reviewVisible.value = true
}

function closeReview() {
  reviewVisible.value = false
  reviewingOrder.value = null
}

// 提交评价 → 已完成
async function submitReview() {
  if (!reviewContent.value.trim()) {
    showToast('请输入评价内容')
    return
  }
  const order = reviewingOrder.value
  try {
    await reviewApi.create({
      orderId: order.id,
      userId: userStore.userId || 1,
      rating: rating.value,
      content: reviewContent.value,
    })
  } catch { /* 后端不可用时仅更新本地状态 */ }
  order.status = 'done'
  order.statusText = '已完成'
  closeReview()
  showToast('评价成功，感谢您的反馈')
}
</script>

<template>
  <div class="orders-page">
    <header class="orders-header">
      <span class="back-btn" @click="router.back()">
        <ChevronLeft :size="22" />
      </span>
      <span class="header-title font-display">我的订单</span>
      <span class="header-right"></span>
    </header>

    <div class="orders-tabs no-scrollbar">
      <span
        v-for="t in tabs"
        :key="t.key"
        class="ord-tab"
        :class="{ active: activeTab === t.key }"
        @click="activeTab = t.key"
      >
        {{ t.label }}
      </span>
    </div>

    <div class="orders-list">
      <div v-for="o in filtered" :key="o.id" class="order-card">
        <div class="order-head">
          <span class="order-no">订单号：{{ o.id }}</span>
          <span class="order-status" :class="o.status">{{ o.statusText }}</span>
        </div>
        <div v-for="(item, idx) in o.items" :key="idx" class="order-item">
          <img :src="item.productImage" :alt="item.productName" class="oi-img" />
          <div class="oi-info">
            <p class="oi-name">{{ item.productName }}</p>
            <p class="oi-price">¥{{ item.price }} × {{ item.quantity }}</p>
          </div>
        </div>
        <div class="order-foot">
          <span class="order-date">{{ o.date }}</span>
          <span class="order-total">共 {{ o.items.length }} 件 合计：<b>¥{{ o.totalAmount }}</b></span>
        </div>
        <div class="order-actions">
          <button v-if="o.status === 'pending'" class="ord-btn primary" @click="goPay(o)">去付款</button>
          <button v-else-if="o.status === 'shipping'" class="ord-btn primary" @click="confirmReceive(o)">确认收货</button>
          <button v-else-if="o.status === 'review'" class="ord-btn primary" @click="openReview(o)">去评价</button>
          <button class="ord-btn" @click="router.push(`/order/${o.id}`)">查看详情</button>
        </div>
      </div>
      <div v-if="!filtered.length" class="empty">暂无相关订单</div>
    </div>

    <!-- 评价弹窗 -->
    <div v-if="reviewVisible" class="review-mask" @click.self="closeReview">
      <div class="review-modal">
        <div class="review-header">
          <span class="review-title">商品评价</span>
          <span class="review-close" @click="closeReview"><X :size="20" /></span>
        </div>
        <div class="review-body">
          <div class="review-item" v-for="(item, idx) in (reviewingOrder?.items || [])" :key="idx">
            <img :src="item.productImage" class="review-img" />
            <span class="review-prod-name">{{ item.productName }}</span>
          </div>
          <div class="rating-row">
            <span class="rating-label">评分</span>
            <div class="stars">
              <Star
                v-for="n in 5"
                :key="n"
                :size="28"
                :fill="n <= rating ? '#f5a623' : 'none'"
                :color="n <= rating ? '#f5a623' : '#ddd'"
                @click="rating = n"
                style="cursor: pointer"
              />
            </div>
          </div>
          <div class="content-row">
            <textarea
              v-model="reviewContent"
              class="review-textarea"
              placeholder="分享您的使用体验，帮助其他用户做出更好的选择"
              rows="4"
              maxlength="200"
            ></textarea>
            <span class="char-count">{{ reviewContent.length }}/200</span>
          </div>
        </div>
        <button class="review-submit" @click="submitReview">提交评价</button>
      </div>
    </div>

    <Toast v-model:visible="toastVisible" :message="toastMsg" />
  </div>
</template>

<style scoped>
.orders-page {
  min-height: 100vh;
  background: var(--color-paper);
}
.orders-header {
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
.orders-tabs {
  display: flex;
  gap: 6px;
  padding: 12px 16px;
  overflow-x: auto;
  border-bottom: 1px solid var(--color-line);
}
.ord-tab {
  flex-shrink: 0;
  padding: 6px 14px;
  font-size: 12px;
  border-radius: 16px;
  background: var(--color-mist);
  color: var(--color-muted);
  cursor: pointer;
}
.ord-tab.active {
  background: var(--color-ink);
  color: #fff;
}
.orders-list {
  padding: 12px 16px;
}
.order-card {
  background: #fff;
  border-radius: 12px;
  padding: 14px;
  margin-bottom: 12px;
}
.order-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}
.order-no {
  font-size: 11px;
  color: var(--color-muted);
}
.order-status {
  font-size: 12px;
  font-weight: 600;
}
.order-status.pending {
  color: #c8443a;
}
.order-status.shipping {
  color: var(--color-gold);
}
.order-status.review {
  color: #4a7c59;
}
.order-status.done {
  color: var(--color-muted);
}
.order-status.after-sale {
  color: #c8443a;
}
.order-item {
  display: flex;
  gap: 10px;
  padding: 8px 0;
  border-top: 1px solid var(--color-line);
}
.oi-img {
  width: 60px;
  height: 75px;
  object-fit: cover;
  border-radius: 6px;
  background: var(--color-mist);
}
.oi-info {
  flex: 1;
}
.oi-name {
  font-size: 13px;
  margin: 0 0 8px;
}
.oi-price {
  font-size: 12px;
  color: var(--color-muted);
  margin: 0;
}
.order-foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 10px;
  border-top: 1px solid var(--color-line);
  margin-top: 8px;
}
.order-date {
  font-size: 11px;
  color: var(--color-muted);
}
.order-total {
  font-size: 12px;
  color: var(--color-muted);
}
.order-total b {
  color: #c8443a;
  font-size: 14px;
}
.order-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 12px;
}
.ord-btn {
  padding: 6px 16px;
  border: 1px solid var(--color-line);
  background: #fff;
  border-radius: 16px;
  font-size: 12px;
  cursor: pointer;
  font-family: inherit;
  color: var(--color-ink);
}
.ord-btn.primary {
  background: var(--color-ink);
  color: #fff;
  border-color: var(--color-ink);
}
.empty {
  text-align: center;
  padding: 80px 0;
  color: var(--color-muted);
  font-size: 14px;
}

/* 评价弹窗 */
.review-mask {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}
.review-modal {
  background: #fff;
  border-radius: 16px;
  width: 100%;
  max-width: 360px;
  overflow: hidden;
}
.review-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  border-bottom: 1px solid var(--color-line);
}
.review-title {
  font-size: 16px;
  font-weight: 600;
}
.review-close {
  cursor: pointer;
  display: flex;
  color: var(--color-muted);
}
.review-body {
  padding: 16px;
  max-height: 60vh;
  overflow-y: auto;
}
.review-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 0;
  border-bottom: 1px solid var(--color-line);
}
.review-img {
  width: 44px;
  height: 44px;
  object-fit: cover;
  border-radius: 8px;
  background: var(--color-mist);
}
.review-prod-name {
  font-size: 13px;
  color: var(--color-ink);
}
.rating-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 0;
}
.rating-label {
  font-size: 14px;
  font-weight: 600;
}
.stars {
  display: flex;
  gap: 4px;
}
.content-row {
  position: relative;
}
.review-textarea {
  width: 100%;
  border: 1px solid var(--color-line);
  border-radius: 10px;
  padding: 12px;
  font-size: 14px;
  font-family: inherit;
  resize: none;
  outline: none;
  box-sizing: border-box;
}
.review-textarea:focus {
  border-color: var(--color-ink);
}
.char-count {
  position: absolute;
  right: 10px;
  bottom: 8px;
  font-size: 11px;
  color: var(--color-muted);
}
.review-submit {
  width: 100%;
  height: 48px;
  background: var(--color-ink);
  color: #fff;
  border: none;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
}
</style>
