<script setup lang="ts">
import { computed, watch, ref } from 'vue'
import { useRoute } from 'vue-router'
import BottomNav from '@/components/BottomNav.vue'
import Home from '@/pages/Home.vue'
import Category from '@/pages/Category.vue'
import ProductDetail from '@/pages/ProductDetail.vue'
import Message from '@/pages/Message.vue'
import Cart from '@/pages/Cart.vue'
import Mine from '@/pages/Mine.vue'
import Search from '@/pages/Search.vue'
import Orders from '@/pages/Orders.vue'
import OrderDetail from '@/pages/OrderDetail.vue'
import Address from '@/pages/Address.vue'
import Help from '@/pages/Help.vue'
import Login from '@/pages/Login.vue'
import Payment from '@/pages/Payment.vue'

const route = useRoute()
// 只在主 Tab 页面显示底部导航栏
const showNav = computed(() => !!route.meta.tab)

const pageComponent = computed(() => {
  const name = route.name
  switch (name) {
    case 'home': return Home
    case 'category': return Category
    case 'detail': return ProductDetail
    case 'message': return Message
    case 'cart': return Cart
    case 'mine': return Mine
    case 'search': return Search
    case 'orders': return Orders
    case 'order-detail': return OrderDetail
    case 'address': return Address
    case 'help': return Help
    case 'login': return Login
    case 'payment': return Payment
    default: return Home
  }
})

const componentKey = ref(0)
watch(() => route.fullPath, () => {
  componentKey.value++
}, { immediate: false })
</script>

<template>
  <div class="app-shell">
    <component :is="pageComponent" :key="componentKey" />
    <BottomNav v-if="showNav" />
  </div>
</template>

<style>
.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
</style>
