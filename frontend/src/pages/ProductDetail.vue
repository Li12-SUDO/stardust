<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ChevronLeft, Headphones, ShoppingBag, Heart, Share2, Truck, ShieldCheck } from 'lucide-vue-next'
import Carousel from '@/components/Carousel.vue'
import Toast from '@/components/Toast.vue'
import { fetchProductById, fetchProducts } from '@/data/products'
import { useCartStore } from '@/stores/cart'
import { useUserStore } from '@/stores/user'
import type { Product } from '@/types'

const route = useRoute()
const router = useRouter()
const cartStore = useCartStore()
const userStore = useUserStore()

const product = ref<Product | undefined>(undefined)
const related = ref<Product[]>([])

const toastVisible = ref(false)
const toastMsg = ref('')
const liked = ref(false)

function showToast(msg: string) {
  toastMsg.value = msg
  toastVisible.value = true
}

// 加载商品详情
async function loadProduct(id: number) {
  product.value = await fetchProductById(id)
  // 加载相关推荐
  if (product.value) {
    try {
      const all = await fetchProducts()
      related.value = all
        .filter((p) => p.category === product.value!.category && p.id !== product.value!.id)
        .slice(0, 4)
    } catch {
      related.value = []
    }
  }
}

watch(
  () => Number(route.params.id),
  (id) => { if (id) loadProduct(id) },
  { immediate: true },
)

// 加入购物车
function addToCart() {
  if (product.value) {
    cartStore.addToCart(product.value.id, 1)
    showToast('已加入购物车')
  }
}

// 立即购买 → 未登录先跳登录，登录后直达支付页
function buyNow() {
  if (!product.value) return
  const paymentPath = router.resolve({
    path: '/payment',
    query: {
      amount: String(product.value.price),
      productId: String(product.value.id),
      productName: product.value.name,
      buyNow: '1',
    },
  }).fullPath

  if (!userStore.isLoggedIn) {
    showToast('请先登录')
    setTimeout(() => {
      router.push({ path: '/login', query: { redirect: paymentPath } })
    }, 600)
    return
  }
  router.push(paymentPath)
}

function goDetail(id: number) {
  router.push(`/detail/${id}`)
}
</script>

<template>
  <div v-if="product" class="detail-page">
    <!-- 顶部返回按钮（浮动） -->
    <div class="float-bar">
      <span class="float-btn" @click="router.push('/category')">
        <ChevronLeft :size="22" />
      </span>
      <div class="float-right">
        <span class="float-btn" @click="liked = !liked">
          <Heart :size="20" :fill="liked ? '#c8443a' : 'none'" :color="liked ? '#c8443a' : 'currentColor'" />
        </span>
        <span class="float-btn" @click="showToast('已复制链接')">
          <Share2 :size="18" />
        </span>
      </div>
    </div>

    <!-- 顶部商品图片轮播 -->
    <Carousel
      :slides="product.images.map((img) => ({ image: img }))"
      :interval="4000"
      height="420px"
      :show-indicator="true"
    />

    <div class="detail-content">
      <!-- 商品信息 -->
      <section class="info-card">
        <div class="brand-row">
          <span class="brand">{{ product.brand }}</span>
          <span v-if="product.isNew" class="badge-new">新品</span>
          <span v-else-if="product.isHot" class="badge-hot">热销</span>
        </div>
        <h1 class="title">{{ product.name }}</h1>
        <div class="price-row">
          <span class="price">¥{{ product.price }}</span>
          <span v-if="product.originalPrice" class="origin">¥{{ product.originalPrice }}</span>
          <span v-if="product.originalPrice" class="discount">
            {{ Math.round((1 - product.price / product.originalPrice) * 100) }}折
          </span>
        </div>

        <div class="meta-row">
          <div class="meta-item">
            <Truck :size="15" color="var(--color-gold)" />
            <span>运费：{{ product.shipping }}</span>
          </div>
          <div class="meta-item">
            <ShieldCheck :size="15" color="var(--color-gold)" />
            <span>剩余库存：{{ product.stock }} 件</span>
          </div>
        </div>
      </section>

      <!-- 商品描述 -->
      <section class="desc-card">
        <h3 class="block-title font-display">商品详情</h3>
        <p class="desc-text">{{ product.description }}</p>
        <div class="tag-row">
          <span v-for="t in product.tags" :key="t" class="tag">{{ t }}</span>
        </div>
      </section>

      <!-- 相关推荐 -->
      <section v-if="related.length" class="related-card">
        <h3 class="block-title font-display">相关推荐</h3>
        <div class="related-row no-scrollbar">
          <div v-for="r in related" :key="r.id" class="related-item" @click="goDetail(r.id)">
            <img :src="r.images[0]" :alt="r.name" loading="lazy" />
            <p class="r-name">{{ r.name }}</p>
            <p class="r-price">¥{{ r.price }}</p>
          </div>
        </div>
      </section>
    </div>

    <!-- 底部操作栏 -->
    <footer class="action-bar">
      <div class="action-icons">
        <div class="action-icon" @click="showToast('已为您接入客服')">
          <Headphones :size="20" />
          <span>客服</span>
        </div>
        <div class="action-icon" @click="router.push('/cart')">
          <div class="cart-icon-wrap">
            <ShoppingBag :size="20" />
            <span v-if="cartStore.totalCount > 0" class="cart-badge">{{ cartStore.totalCount }}</span>
          </div>
          <span>购物车</span>
        </div>
      </div>
      <div class="action-btns">
        <button class="btn btn-cart" @click="addToCart">加入购物车</button>
        <button class="btn btn-buy" @click="buyNow">立即购买</button>
      </div>
    </footer>

    <Toast v-model:visible="toastVisible" :message="toastMsg" />
  </div>
</template>

<style scoped>
.detail-page {
  min-height: 100vh;
  background: var(--color-paper);
  padding-bottom: 70px;
}
.float-bar {
  position: fixed;
  top: 12px;
  left: 0;
  right: 0;
  max-width: 480px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  padding: 0 16px;
  z-index: 50;
}
.float-right {
  display: flex;
  gap: 8px;
}
.float-btn {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}
.detail-content {
  padding: 16px;
}
.info-card {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 12px;
}
.brand-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
}
.brand {
  font-size: 11px;
  letter-spacing: 1.5px;
  color: var(--color-muted);
  text-transform: uppercase;
}
.badge-new,
.badge-hot {
  font-size: 10px;
  padding: 1px 6px;
  border-radius: 3px;
  color: #fff;
  font-weight: 600;
}
.badge-new {
  background: var(--color-ink);
}
.badge-hot {
  background: var(--color-gold);
}
.title {
  font-size: 18px;
  font-weight: 600;
  margin: 0 0 10px;
  line-height: 1.4;
}
.price-row {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-bottom: 14px;
}
.price {
  font-size: 26px;
  font-weight: 700;
  color: #c8443a;
}
.origin {
  font-size: 14px;
  color: var(--color-muted);
  text-decoration: line-through;
}
.discount {
  font-size: 11px;
  color: #c8443a;
  background: rgba(200, 68, 58, 0.1);
  padding: 2px 6px;
  border-radius: 3px;
}
.meta-row {
  display: flex;
  gap: 20px;
  padding-top: 12px;
  border-top: 1px solid var(--color-line);
}
.meta-item {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  color: var(--color-muted);
}
.desc-card {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 12px;
}
.block-title {
  font-size: 16px;
  font-weight: 600;
  margin: 0 0 10px;
}
.desc-text {
  font-size: 13px;
  line-height: 1.7;
  color: #444;
  margin: 0 0 12px;
}
.tag-row {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}
.tag {
  font-size: 11px;
  padding: 3px 10px;
  background: var(--color-mist);
  border-radius: 12px;
  color: var(--color-ink);
}
.related-card {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
}
.related-row {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding-bottom: 4px;
}
.related-item {
  flex-shrink: 0;
  width: 100px;
  cursor: pointer;
}
.related-item img {
  width: 100px;
  height: 130px;
  object-fit: cover;
  border-radius: 8px;
  background: var(--color-mist);
}
.r-name {
  font-size: 11px;
  margin: 6px 0 2px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.r-price {
  font-size: 12px;
  font-weight: 600;
  color: #c8443a;
  margin: 0;
}
.action-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  max-width: 480px;
  margin: 0 auto;
  height: 60px;
  background: rgba(250, 248, 245, 0.98);
  backdrop-filter: blur(12px);
  border-top: 1px solid var(--color-line);
  display: flex;
  align-items: center;
  padding: 0 12px;
  z-index: 100;
  gap: 12px;
}
.action-icons {
  display: flex;
  gap: 16px;
}
.action-icon {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  font-size: 10px;
  color: var(--color-ink);
  cursor: pointer;
}
.cart-icon-wrap {
  position: relative;
}
.cart-badge {
  position: absolute;
  top: -6px;
  right: -8px;
  min-width: 14px;
  height: 14px;
  padding: 0 3px;
  background: var(--color-ink);
  color: #fff;
  font-size: 9px;
  border-radius: 7px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.action-btns {
  flex: 1;
  display: flex;
  gap: 8px;
}
.btn {
  flex: 1;
  height: 42px;
  border: none;
  border-radius: 21px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
  transition: opacity 0.2s;
}
.btn:active {
  opacity: 0.8;
}
.btn-cart {
  background: var(--color-ink);
  color: #fff;
}
.btn-buy {
  background: var(--color-gold);
  color: #fff;
}
</style>
