import { createRouter, createWebHashHistory } from 'vue-router'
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

// 路由配置
const routes = [
  { path: '/', name: 'home', component: Home, meta: { tab: 'home' } },
  { path: '/category', name: 'category', component: Category, meta: { tab: 'category' } },
  { path: '/detail/:id', name: 'detail', component: ProductDetail },
  { path: '/message', name: 'message', component: Message, meta: { tab: 'message' } },
  { path: '/cart', name: 'cart', component: Cart, meta: { tab: 'cart', auth: true } },
  { path: '/mine', name: 'mine', component: Mine, meta: { tab: 'mine' } },
  { path: '/search', name: 'search', component: Search },
  { path: '/orders', name: 'orders', component: Orders, meta: { auth: true } },
  { path: '/order/:id', name: 'order-detail', component: OrderDetail, meta: { auth: true } },
  { path: '/address', name: 'address', component: Address, meta: { auth: true } },
  { path: '/help', name: 'help', component: Help },
  { path: '/login', name: 'login', component: Login },
  { path: '/payment', name: 'payment', component: Payment, meta: { auth: true } },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

// 路由守卫：需要登录的页面跳转到登录页
router.beforeEach((to, _from, next) => {
  if (to.meta.auth) {
    const user = localStorage.getItem('stardust_user')
    if (!user) {
      return next({ path: '/login', query: { redirect: to.fullPath } })
    }
  }
  next()
})

export default router
