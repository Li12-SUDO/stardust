<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Home, LayoutGrid, MessageCircle, ShoppingBag, User } from 'lucide-vue-next'
import { useCartStore } from '@/stores/cart'

const route = useRoute()
const router = useRouter()
const cartStore = useCartStore()

const tabs = [
  { name: 'home', label: '首页', icon: Home, path: '/' },
  { name: 'category', label: '分类', icon: LayoutGrid, path: '/category' },
  { name: 'message', label: '消息', icon: MessageCircle, path: '/message' },
  { name: 'cart', label: '购物车', icon: ShoppingBag, path: '/cart' },
  { name: 'mine', label: '我的', icon: User, path: '/mine' },
]

const activeTab = computed(() => (route.meta.tab as string) || 'home')

function go(path: string) {
  router.push(path)
}
</script>

<template>
  <nav class="bottom-nav">
    <div
      v-for="tab in tabs"
      :key="tab.name"
      class="nav-item"
      :class="{ active: activeTab === tab.name }"
      @click="go(tab.path)"
    >
      <div class="nav-icon-wrap">
        <component :is="tab.icon" :size="22" :stroke-width="activeTab === tab.name ? 2.2 : 1.6" />
        <span v-if="tab.name === 'cart' && cartStore.totalCount > 0" class="badge">
          {{ cartStore.totalCount }}
        </span>
        <span v-else-if="tab.name === 'message'" class="dot"></span>
      </div>
      <span class="nav-label">{{ tab.label }}</span>
    </div>
  </nav>
</template>

<style scoped>
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  max-width: 480px;
  margin: 0 auto;
  height: 60px;
  background: rgba(250, 248, 245, 0.96);
  backdrop-filter: blur(12px);
  border-top: 1px solid var(--color-line);
  display: flex;
  z-index: 100;
}
.nav-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  color: var(--color-muted);
  transition: color 0.2s;
  cursor: pointer;
}
.nav-item.active {
  color: var(--color-ink);
}
.nav-icon-wrap {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}
.nav-label {
  font-size: 10px;
  letter-spacing: 0.5px;
  font-weight: 500;
}
.badge {
  position: absolute;
  top: -6px;
  right: -10px;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  background: var(--color-ink);
  color: #fff;
  font-size: 10px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
}
.dot {
  position: absolute;
  top: -2px;
  right: -4px;
  width: 7px;
  height: 7px;
  background: #c8443a;
  border-radius: 50%;
}
</style>
