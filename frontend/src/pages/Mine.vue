<script setup lang="ts">
import { useRouter } from 'vue-router'
import {
  ChevronRight,
  CreditCard,
  Package,
  Star,
  RotateCcw,
  ClipboardList,
  MapPin,
  LifeBuoy,
  Settings,
} from 'lucide-vue-next'
import { useUserStore } from '@/stores/user'
import { useCartStore } from '@/stores/cart'
import Toast from '@/components/Toast.vue'
import { ref } from 'vue'

const router = useRouter()
const userStore = useUserStore()
const cartStore = useCartStore()

const toastVisible = ref(false)
const toastMsg = ref('')

function showToast(msg: string) {
  toastMsg.value = msg
  toastVisible.value = true
}

const orderStatus = [
  { label: '待付款', icon: CreditCard, key: 'pending' },
  { label: '待收货', icon: Package, key: 'shipping' },
  { label: '待评价', icon: Star, key: 'review' },
  { label: '退货/售后', icon: RotateCcw, key: 'after-sale' },
]

const menuList = [
  { label: '我的订单', icon: ClipboardList, path: '/orders' },
  { label: '收货地址', icon: MapPin, path: '/address' },
  { label: '我的帮助', icon: LifeBuoy, path: '/help' },
  { label: '设置', icon: Settings, path: '' },
]

function logout() {
  userStore.logout()
  cartStore.clearCart()
  showToast('已退出登录')
  setTimeout(() => router.replace('/'), 1000)
}

function goStatus(key: string) {
  router.push({ path: '/orders', query: { status: key } })
}

function goMenu(path: string) {
  if (path) router.push(path)
  else showToast('功能开发中')
}
</script>

<template>
  <div class="mine-page">
    <header class="mine-header">
      <span class="header-left"></span>
      <span class="header-title font-display">我的</span>
      <span class="header-right">
        <Settings :size="20" />
      </span>
    </header>

    <!-- 用户信息卡片 -->
    <div class="user-card">
      <template v-if="userStore.isLoggedIn">
        <img :src="userStore.avatar" alt="avatar" class="user-avatar" />
        <div class="user-info">
          <p class="user-name">{{ userStore.username }}</p>
          <p class="user-sub">会员等级 · GOLD</p>
        </div>
        <button class="logout-btn" @click="logout">退出</button>
      </template>
      <template v-else>
        <div class="user-avatar placeholder">👤</div>
        <div class="user-info">
          <p class="user-name" @click="router.push('/login')">点击登录</p>
          <p class="user-sub">登录后享受更多权益</p>
        </div>
      </template>
    </div>

    <!-- 订单状态入口 -->
    <div class="order-section">
      <div class="section-head" @click="router.push('/orders')">
        <span class="section-title">我的订单</span>
        <span class="section-more">查看全部订单 <ChevronRight :size="14" /></span>
      </div>
      <div class="order-status-row">
        <div
          v-for="s in orderStatus"
          :key="s.key"
          class="status-item"
          @click="goStatus(s.key)"
        >
          <component :is="s.icon" :size="24" :stroke-width="1.5" />
          <span class="status-label">{{ s.label }}</span>
        </div>
      </div>
    </div>

    <!-- 功能列表 -->
    <div class="menu-section">
      <div
        v-for="m in menuList"
        :key="m.label"
        class="menu-item"
        @click="goMenu(m.path)"
      >
        <div class="menu-left">
          <component :is="m.icon" :size="18" :stroke-width="1.5" />
          <span class="menu-label">{{ m.label }}</span>
        </div>
        <ChevronRight :size="16" color="var(--color-muted)" />
      </div>
    </div>

    <!-- 数据统计 -->
    <div class="stats-section">
      <div class="stat-item" @click="router.push('/cart')">
        <p class="stat-num">{{ cartStore.totalCount }}</p>
        <p class="stat-label">购物车</p>
      </div>
      <div class="stat-item" @click="showToast('收藏功能开发中')">
        <p class="stat-num">12</p>
        <p class="stat-label">收藏</p>
      </div>
      <div class="stat-item" @click="showToast('优惠券功能开发中')">
        <p class="stat-num">3</p>
        <p class="stat-label">优惠券</p>
      </div>
      <div class="stat-item" @click="showToast('积分功能开发中')">
        <p class="stat-num">860</p>
        <p class="stat-label">积分</p>
      </div>
    </div>

    <div class="bottom-spacer"></div>
    <Toast v-model:visible="toastVisible" :message="toastMsg" />
  </div>
</template>

<style scoped>
.mine-page {
  min-height: 100vh;
  background: var(--color-paper);
}
.mine-header {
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
.header-right {
  width: 32px;
  display: flex;
  justify-content: flex-end;
  cursor: pointer;
}
.user-card {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 24px 20px;
  background: linear-gradient(135deg, #1a1a1a, #2d2d2d);
  margin: 12px;
  border-radius: 16px;
}
.user-avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid var(--color-gold);
  background: #444;
}
.user-avatar.placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
}
.user-info {
  flex: 1;
}
.user-name {
  font-size: 18px;
  font-weight: 600;
  color: #fff;
  margin: 0 0 4px;
  cursor: pointer;
}
.user-sub {
  font-size: 12px;
  color: var(--color-gold-soft);
  margin: 0;
  letter-spacing: 1px;
}
.logout-btn {
  padding: 6px 16px;
  background: transparent;
  border: 1px solid var(--color-gold);
  color: var(--color-gold);
  border-radius: 14px;
  font-size: 12px;
  cursor: pointer;
  font-family: inherit;
}
.order-section {
  background: #fff;
  margin: 0 12px 12px;
  border-radius: 12px;
  padding: 16px;
}
.section-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  cursor: pointer;
}
.section-title {
  font-size: 15px;
  font-weight: 600;
}
.section-more {
  font-size: 11px;
  color: var(--color-muted);
  display: flex;
  align-items: center;
}
.order-status-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}
.status-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  color: var(--color-ink);
}
.status-label {
  font-size: 11px;
}
.menu-section {
  background: #fff;
  margin: 0 12px 12px;
  border-radius: 12px;
  overflow: hidden;
}
.menu-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  border-bottom: 1px solid var(--color-line);
  cursor: pointer;
}
.menu-item:last-child {
  border-bottom: none;
}
.menu-left {
  display: flex;
  align-items: center;
  gap: 12px;
}
.menu-label {
  font-size: 14px;
}
.stats-section {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  background: #fff;
  margin: 0 12px;
  border-radius: 12px;
  padding: 16px 0;
}
.stat-item {
  text-align: center;
  cursor: pointer;
  transition: opacity 0.15s;
}
.stat-item:hover {
  opacity: 0.7;
}
.stat-num {
  font-size: 20px;
  font-weight: 700;
  color: var(--color-ink);
  margin: 0 0 2px;
  font-family: 'Playfair Display', serif;
}
.stat-label {
  font-size: 11px;
  color: var(--color-muted);
  margin: 0;
}
.bottom-spacer {
  height: 80px;
}
</style>
