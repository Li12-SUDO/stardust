<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ChevronLeft, Check, Truck, Star, PackageCheck, Trash2, RotateCcw, X } from 'lucide-vue-next'
import { orderApi, refundApi } from '@/api'
import { useUserStore } from '@/stores/user'
import Toast from '@/components/Toast.vue'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const orderId = Number(route.params.id)
const order = ref<any>(null)
const loading = ref(true)
const toastVisible = ref(false)
const toastMsg = ref('')
const confirmDelete = ref(false)

// 退货弹窗
const refundVisible = ref(false)
const refundReason = ref('')
const refundDesc = ref('')
const refundReasons = [
  '商品质量问题',
  '收到商品损坏',
  '商品与描述不符',
  '不想要了',
  '尺寸/颜色不合适',
  '其他原因',
]

function showToast(msg: string) {
  toastMsg.value = msg
  toastVisible.value = true
}

const statusMap: Record<string, string> = {
  pending: '待付款',
  shipping: '待收货',
  review: '待评价',
  done: '已完成',
  'after-sale': '退货/售后',
}

const refundStatusMap: Record<string, string> = {
  processing: '处理中',
  approved: '已通过',
  rejected: '已拒绝',
  refunded: '已退款',
  cancelled: '已撤销',
}

function refundStatusText(status: string) {
  return refundStatusMap[status] || status
}

// 状态流水线步骤
const steps = computed(() => {
  const s = order.value?.status
  return [
    { key: 'pending', label: '待付款', icon: Check, done: true },
    { key: 'shipping', label: '待收货', icon: Truck, done: ['shipping', 'review', 'done', 'after-sale'].includes(s) },
    { key: 'review', label: '待评价', icon: Star, done: ['review', 'done', 'after-sale'].includes(s) },
    { key: 'done', label: '已完成', icon: PackageCheck, done: ['done', 'after-sale'].includes(s) },
  ]
})

const currentStepIndex = computed(() => {
  const s = order.value?.status
  const idx = steps.value.findIndex((step) => step.key === s)
  return idx >= 0 ? idx : steps.value.length - 1
})

const orderDate = computed(() => {
  const d = order.value?.createdAt || order.value?.created_at || ''
  if (!d) return ''
  return String(d).replace('T', ' ').substring(0, 16)
})

async function loadOrder() {
  loading.value = true
  try {
    const data = await orderApi.detail(orderId)
    order.value = data
  } catch {
    order.value = null
  } finally {
    loading.value = false
  }
}

onMounted(loadOrder)

function goBack() {
  if (window.history.length > 1) {
    router.back()
  } else {
    router.push('/orders')
  }
}

// 去付款
function goPay() {
  router.push({ path: '/payment', query: { orderId: order.value.id, amount: order.value.totalAmount } })
}

// 确认收货
async function confirmReceive() {
  try {
    await orderApi.updateStatus(order.value.id, 'review')
  } catch { /* 忽略 */ }
  order.value.status = 'review'
  showToast('已确认收货')
}

// 打开退货弹窗
function openRefund() {
  refundReason.value = ''
  refundDesc.value = ''
  refundVisible.value = true
}

// 提交退货申请
async function submitRefund() {
  if (!refundReason.value) {
    showToast('请选择退货原因')
    return
  }
  try {
    await refundApi.create({
      orderId: order.value.id,
      userId: userStore.userId || 1,
      reason: refundReason.value,
      description: refundDesc.value,
    })
    order.value.status = 'after-sale'
    // 重新加载获取退货信息
    await loadOrder()
  } catch {
    // 后端不可用时本地更新
    order.value.status = 'after-sale'
    order.value.refund = {
      reason: refundReason.value,
      description: refundDesc.value,
      status: 'processing',
    }
  }
  refundVisible.value = false
  showToast('退货申请已提交，等待商家处理')
}

// 撤销退货
async function cancelRefund() {
  try {
    await refundApi.cancel(order.value.id)
  } catch { /* 忽略 */ }
  order.value.status = 'done'
  order.value.refund = null
  showToast('已撤销退货申请')
}

// 删除订单
async function deleteOrder() {
  confirmDelete.value = false
  try {
    await orderApi.delete(order.value.id)
  } catch { /* 忽略 */ }
  showToast('订单已删除')
  setTimeout(() => router.replace('/orders'), 800)
}
</script>

<template>
  <div class="detail-page">
    <header class="detail-header">
      <span class="back-btn" @click="goBack">
        <ChevronLeft :size="22" />
      </span>
      <span class="header-title font-display">订单详情</span>
      <span class="header-right"></span>
    </header>

    <!-- 加载中 -->
    <div v-if="loading" class="loading">加载中…</div>

    <!-- 无数据 -->
    <div v-else-if="!order" class="loading">订单不存在</div>

    <!-- 订单内容 -->
    <template v-else>
      <!-- 状态流水线 -->
      <div class="status-bar">
        <div class="status-current">{{ statusMap[order.status] || order.status }}</div>
        <div v-if="order.status === 'after-sale'" class="refund-notice">
          退货申请处理中，请耐心等待商家审核
        </div>
        <div class="status-steps">
          <div
            v-for="(step, idx) in steps"
            :key="step.key"
            class="step"
            :class="{ done: step.done, active: idx === currentStepIndex }"
          >
            <div class="step-icon">
              <component :is="step.icon" :size="16" />
            </div>
            <span class="step-label">{{ step.label }}</span>
            <span v-if="idx < steps.length - 1" class="step-line" :class="{ filled: step.done }"></span>
          </div>
        </div>
      </div>

      <!-- 收货地址 -->
      <div class="section address-card" v-if="order.address">
        <div class="section-title">收货地址</div>
        <div class="addr-content">
          <div class="addr-row">
            <span class="addr-name">{{ order.address.name }}</span>
            <span class="addr-phone">{{ order.address.phone }}</span>
          </div>
          <p class="addr-detail">{{ order.address.detail }}</p>
        </div>
      </div>
      <div class="section address-card" v-else>
        <div class="section-title">收货地址</div>
        <p class="addr-empty">暂无收货地址信息</p>
      </div>

      <!-- 退货信息 -->
      <div class="section refund-card" v-if="order.refund">
        <div class="section-title">退货信息</div>
        <div class="info-row">
          <span class="info-label">退货原因</span>
          <span class="info-value">{{ order.refund.reason }}</span>
        </div>
        <div class="info-row" v-if="order.refund.description">
          <span class="info-label">问题描述</span>
          <span class="info-value">{{ order.refund.description }}</span>
        </div>
        <div class="info-row">
          <span class="info-label">退货状态</span>
          <span class="info-value refund-status">{{ refundStatusText(order.refund.status) }}</span>
        </div>
      </div>

      <!-- 商品列表 -->
      <div class="section">
        <div class="section-title">商品信息</div>
        <div v-for="(item, idx) in (order.items || [])" :key="idx" class="goods-item">
          <img :src="item.productImage" class="goods-img" />
          <div class="goods-info">
            <p class="goods-name">{{ item.productName }}</p>
            <p class="goods-price">¥{{ item.price }} × {{ item.quantity }}</p>
          </div>
          <span class="goods-subtotal">¥{{ (item.price * item.quantity).toFixed(2) }}</span>
        </div>
      </div>

      <!-- 订单信息 -->
      <div class="section">
        <div class="section-title">订单信息</div>
        <div class="info-row">
          <span class="info-label">订单编号</span>
          <span class="info-value">{{ order.orderNo || order.id }}</span>
        </div>
        <div class="info-row">
          <span class="info-label">下单时间</span>
          <span class="info-value">{{ orderDate }}</span>
        </div>
        <div class="info-row">
          <span class="info-label">支付方式</span>
          <span class="info-value">{{ order.paymentMethod === 'wechat' ? '微信支付' : order.paymentMethod === 'alipay' ? '支付宝' : '在线支付' }}</span>
        </div>
        <div class="info-row total">
          <span class="info-label">订单总额</span>
          <span class="info-value price">¥{{ order.totalAmount }}</span>
        </div>
      </div>

      <!-- 底部操作 -->
      <div class="action-bar">
        <!-- 已完成：可申请售后、删除 -->
        <template v-if="order.status === 'done'">
          <button class="action-btn delete" @click="confirmDelete = true">
            <Trash2 :size="14" /> 删除订单
          </button>
          <button class="action-btn" @click="openRefund">
            <RotateCcw :size="14" /> 申请售后
          </button>
        </template>
        <!-- 待评价：可申请售后 -->
        <template v-else-if="order.status === 'review'">
          <button class="action-btn" @click="openRefund">
            <RotateCcw :size="14" /> 申请售后
          </button>
          <button class="action-btn primary" @click="router.push('/orders')">去评价</button>
        </template>
        <!-- 退货中：可撤销退货 -->
        <template v-else-if="order.status === 'after-sale'">
          <button class="action-btn" @click="cancelRefund">撤销退货</button>
        </template>
        <!-- 待付款 -->
        <button v-else-if="order.status === 'pending'" class="action-btn primary" @click="goPay">去付款</button>
        <!-- 待收货 -->
        <button v-else-if="order.status === 'shipping'" class="action-btn primary" @click="confirmReceive">确认收货</button>
      </div>
    </template>

    <!-- 退货申请弹窗 -->
    <div v-if="refundVisible" class="refund-mask" @click.self="refundVisible = false">
      <div class="refund-modal">
        <div class="refund-header">
          <span class="refund-title">申请退货/售后</span>
          <span class="refund-close" @click="refundVisible = false"><X :size="20" /></span>
        </div>
        <div class="refund-body">
          <div class="refund-section">
            <p class="refund-label">退货原因 <span class="required">*</span></p>
            <div class="reason-list">
              <label
                v-for="r in refundReasons"
                :key="r"
                class="reason-item"
                :class="{ checked: refundReason === r }"
              >
                <input type="radio" :value="r" v-model="refundReason" />
                <span>{{ r }}</span>
              </label>
            </div>
          </div>
          <div class="refund-section">
            <p class="refund-label">问题描述</p>
            <textarea
              v-model="refundDesc"
              class="refund-textarea"
              placeholder="请描述您遇到的问题，以便我们更好地处理"
              rows="3"
              maxlength="200"
            ></textarea>
          </div>
          <div class="refund-tips">
            <p>· 退货商品需保持完好，不影响二次销售</p>
            <p>· 提交后商家将在1-3个工作日内审核</p>
            <p>· 审核通过后退款将原路退回</p>
          </div>
        </div>
        <button class="refund-submit" @click="submitRefund">提交申请</button>
      </div>
    </div>

    <!-- 删除确认弹窗 -->
    <div v-if="confirmDelete" class="confirm-mask" @click.self="confirmDelete = false">
      <div class="confirm-modal">
        <p class="confirm-text">确定要删除此订单吗？删除后不可恢复。</p>
        <div class="confirm-actions">
          <button class="confirm-btn cancel" @click="confirmDelete = false">取消</button>
          <button class="confirm-btn ok" @click="deleteOrder">确定</button>
        </div>
      </div>
    </div>

    <Toast v-model:visible="toastVisible" :message="toastMsg" />
  </div>
</template>

<style scoped>
.detail-page {
  min-height: 100vh;
  background: var(--color-paper);
  padding-bottom: 80px;
}
.detail-header {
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
.loading {
  text-align: center;
  padding: 80px 0;
  color: var(--color-muted);
  font-size: 14px;
}

/* 状态流水线 */
.status-bar {
  background: #fff;
  margin: 12px;
  border-radius: 16px;
  padding: 20px 16px;
}
.status-current {
  font-size: 18px;
  font-weight: 700;
  color: var(--color-ink);
  margin-bottom: 20px;
}
.status-steps {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
}
.step {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  flex: 1;
}
.step-icon {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-mist);
  color: var(--color-muted);
  transition: all 0.3s;
  z-index: 1;
}
.step.done .step-icon {
  background: var(--color-ink);
  color: #fff;
}
.step.active .step-icon {
  background: #c8443a;
  color: #fff;
  transform: scale(1.1);
}
.step-label {
  font-size: 11px;
  color: var(--color-muted);
  margin-top: 6px;
}
.step.done .step-label {
  color: var(--color-ink);
  font-weight: 500;
}
.step.active .step-label {
  color: #c8443a;
  font-weight: 600;
}
.step-line {
  position: absolute;
  top: 14px;
  left: 50%;
  width: 100%;
  height: 2px;
  background: var(--color-line);
}
.step-line.filled {
  background: var(--color-ink);
}

/* 通用卡片 */
.section {
  background: #fff;
  margin: 12px;
  border-radius: 16px;
  padding: 16px;
}
.section-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-ink);
  margin-bottom: 12px;
}

/* 地址卡片 */
.addr-content {
  padding-left: 0;
}
.addr-row {
  display: flex;
  align-items: center;
  gap: 12px;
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
}
.addr-empty {
  font-size: 13px;
  color: var(--color-muted);
  margin: 0;
}

/* 退货信息卡片 */
.refund-card {
  border-left: 3px solid #c8443a;
}
.refund-status {
  color: #c8443a;
  font-weight: 600;
}

/* 商品 */
.goods-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid var(--color-line);
}
.goods-item:last-child {
  border-bottom: none;
}
.goods-img {
  width: 56px;
  height: 56px;
  object-fit: cover;
  border-radius: 8px;
  background: var(--color-mist);
}
.goods-info {
  flex: 1;
}
.goods-name {
  font-size: 13px;
  margin: 0 0 6px;
}
.goods-price {
  font-size: 12px;
  color: var(--color-muted);
  margin: 0;
}
.goods-subtotal {
  font-size: 13px;
  font-weight: 600;
  color: #c8443a;
}

/* 订单信息 */
.info-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
}
.info-label {
  font-size: 13px;
  color: var(--color-muted);
}
.info-value {
  font-size: 13px;
  color: var(--color-ink);
}
.info-row.total {
  border-top: 1px solid var(--color-line);
  margin-top: 4px;
  padding-top: 12px;
}
.info-value.price {
  font-size: 16px;
  font-weight: 700;
  color: #c8443a;
}

/* 底部操作栏 */
.action-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  max-width: 480px;
  margin: 0 auto;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(12px);
  border-top: 1px solid var(--color-line);
  z-index: 100;
}
.action-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 20px;
  border: 1px solid var(--color-line);
  background: #fff;
  border-radius: 20px;
  font-size: 13px;
  cursor: pointer;
  font-family: inherit;
  color: var(--color-ink);
}
.action-btn.primary {
  background: var(--color-ink);
  color: #fff;
  border-color: var(--color-ink);
}
.action-btn.delete {
  color: #c8443a;
  border-color: #c8443a;
}

/* 售后通知 */
.refund-notice {
  font-size: 12px;
  color: #c8443a;
  background: #fdf2f0;
  padding: 8px 12px;
  border-radius: 8px;
  margin-bottom: 16px;
}

/* 退货弹窗 */
.refund-mask {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 2000;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}
.refund-modal {
  background: #fff;
  border-radius: 16px 16px 0 0;
  width: 100%;
  max-width: 480px;
  max-height: 85vh;
  overflow-y: auto;
}
.refund-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  border-bottom: 1px solid var(--color-line);
  position: sticky;
  top: 0;
  background: #fff;
  z-index: 1;
}
.refund-title {
  font-size: 16px;
  font-weight: 600;
}
.refund-close {
  cursor: pointer;
  display: flex;
  color: var(--color-muted);
}
.refund-body {
  padding: 16px;
}
.refund-section {
  margin-bottom: 20px;
}
.refund-label {
  font-size: 14px;
  font-weight: 600;
  margin: 0 0 12px;
}
.required {
  color: #c8443a;
}
.reason-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.reason-item {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 14px;
  border: 1px solid var(--color-line);
  border-radius: 20px;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
}
.reason-item input {
  display: none;
}
.reason-item.checked {
  border-color: var(--color-ink);
  background: var(--color-ink);
  color: #fff;
}
.refund-textarea {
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
.refund-textarea:focus {
  border-color: var(--color-ink);
}
.refund-tips {
  background: var(--color-mist);
  border-radius: 8px;
  padding: 12px;
}
.refund-tips p {
  font-size: 12px;
  color: var(--color-muted);
  margin: 0 0 4px;
  line-height: 1.6;
}
.refund-tips p:last-child {
  margin-bottom: 0;
}
.refund-submit {
  width: 100%;
  height: 48px;
  background: var(--color-ink);
  color: #fff;
  border: none;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
  position: sticky;
  bottom: 0;
}

/* 删除确认弹窗 */
.confirm-mask {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
}
.confirm-modal {
  background: #fff;
  border-radius: 14px;
  width: 280px;
  overflow: hidden;
}
.confirm-text {
  padding: 24px 20px;
  font-size: 14px;
  text-align: center;
  margin: 0;
}
.confirm-actions {
  display: flex;
  border-top: 1px solid var(--color-line);
}
.confirm-btn {
  flex: 1;
  padding: 14px 0;
  border: none;
  background: #fff;
  font-size: 15px;
  cursor: pointer;
  font-family: inherit;
}
.confirm-btn.cancel {
  border-right: 1px solid var(--color-line);
  color: var(--color-muted);
}
.confirm-btn.ok {
  color: #c8443a;
  font-weight: 600;
}
</style>
