<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { Sparkles, Flame, Tag, Crown, ChevronRight } from 'lucide-vue-next'
import SearchBar from '@/components/SearchBar.vue'
import Carousel from '@/components/Carousel.vue'
import ProductCard from '@/components/ProductCard.vue'
import {
  fetchBanners,
  fetchNewProducts,
  fetchHotProducts,
  fetchCategories,
} from '@/data/products'
import type { Product, Category } from '@/types'

const router = useRouter()
const newProducts = ref<Product[]>([])
const hotProducts = ref<Product[]>([])
const categoryList = ref<Category[]>([])
const carouselSlides = ref<{ image: string; title: string; subtitle: string }[]>([])

const features = [
  { label: '每周上新', icon: Sparkles, path: '/category' },
  { label: '热销榜单', icon: Flame, path: '/category' },
  { label: '限时特卖', icon: Tag, path: '/category' },
  { label: '品牌专区', icon: Crown, path: '/category' },
]

onMounted(async () => {
  const [banners, news, hots, cats] = await Promise.all([
    fetchBanners(),
    fetchNewProducts(),
    fetchHotProducts(),
    fetchCategories(),
  ])
  carouselSlides.value = (banners || []).map((b: any) => ({
    image: b.image,
    title: b.title,
    subtitle: b.subtitle,
  }))
  newProducts.value = news
  hotProducts.value = hots
  categoryList.value = cats
})

function goCategory(id: string) {
  router.push({ path: '/category', query: { cat: id } })
}
</script>

<template>
  <div class="home">
    <!-- 顶部搜索栏 -->
    <header class="home-header">
      <div class="logo font-display">STARDUST</div>
      <SearchBar />
    </header>

    <div class="home-content">
      <!-- 轮播图 -->
      <section class="section">
        <Carousel :slides="carouselSlides" :interval="3500" height="190px" />
      </section>

      <!-- 按钮功能区 -->
      <section class="features">
        <div
          v-for="f in features"
          :key="f.label"
          class="feature-item"
          @click="router.push(f.path)"
        >
          <div class="feature-icon">
            <component :is="f.icon" :size="22" :stroke-width="1.5" />
          </div>
          <span class="feature-label">{{ f.label }}</span>
        </div>
      </section>

      <!-- 分类入口 -->
      <section class="category-strip">
        <div
          v-for="c in categoryList"
          :key="c.id"
          class="cat-chip"
          @click="goCategory(c.id)"
        >
          <span class="cat-emoji">{{ c.icon }}</span>
          <span class="cat-name">{{ c.name }}</span>
        </div>
      </section>

      <!-- 每周上新 -->
      <section class="section">
        <div class="section-head">
          <div>
            <p class="section-eyebrow">WEEKLY ARRIVALS</p>
            <h2 class="section-title font-display">每周上新</h2>
          </div>
          <span class="more" @click="router.push('/category')">
            查看全部 <ChevronRight :size="14" />
          </span>
        </div>
        <div class="scroll-row no-scrollbar">
          <div v-for="p in newProducts" :key="p.id" class="scroll-card">
            <ProductCard :product="p" />
          </div>
        </div>
      </section>

      <!-- 热销商品 -->
      <section class="section">
        <div class="section-head">
          <div>
            <p class="section-eyebrow">BEST SELLERS</p>
            <h2 class="section-title font-display">热销商品</h2>
          </div>
          <span class="more" @click="router.push('/category')">
            查看全部 <ChevronRight :size="14" />
          </span>
        </div>
        <div class="product-grid">
          <ProductCard v-for="p in hotProducts" :key="p.id" :product="p" />
        </div>
      </section>

      <!-- 全部商品 -->
      <section class="section">
        <div class="section-head">
          <div>
            <p class="section-eyebrow">DISCOVER</p>
            <h2 class="section-title font-display">为你推荐</h2>
          </div>
        </div>
        <div class="product-grid">
          <ProductCard
            v-for="p in [...newProducts, ...hotProducts].slice(0, 8)"
            :key="p.id"
            :product="p"
          />
        </div>
      </section>
    </div>

    <div class="bottom-spacer"></div>
  </div>
</template>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
.home-header {
  position: sticky;
  top: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: rgba(250, 248, 245, 0.96);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--color-line);
}
.logo {
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 2px;
  color: var(--color-ink);
  white-space: nowrap;
}
.home-content {
  flex: 1;
  padding: 0 16px;
}
.section {
  margin-top: 20px;
}
.features {
  margin-top: 20px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}
.feature-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  cursor: pointer;
}
.feature-icon {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--color-mist);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-ink);
  transition: all 0.2s;
}
.feature-item:active .feature-icon {
  background: var(--color-ink);
  color: #fff;
}
.feature-label {
  font-size: 11px;
  color: var(--color-ink);
}
.category-strip {
  margin-top: 20px;
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding-bottom: 4px;
}
.cat-chip {
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 10px 14px;
  background: #fff;
  border: 1px solid var(--color-line);
  border-radius: 12px;
  cursor: pointer;
  min-width: 64px;
}
.cat-emoji {
  font-size: 22px;
}
.cat-name {
  font-size: 11px;
  color: var(--color-ink);
}
.section-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 12px;
}
.section-eyebrow {
  font-size: 10px;
  letter-spacing: 2px;
  color: var(--color-gold);
  margin: 0 0 2px;
  font-weight: 500;
}
.section-title {
  font-size: 20px;
  margin: 0;
  font-weight: 600;
}
.more {
  font-size: 11px;
  color: var(--color-muted);
  display: flex;
  align-items: center;
  cursor: pointer;
}
.scroll-row {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding-bottom: 4px;
}
.scroll-card {
  flex-shrink: 0;
  width: 140px;
}
.product-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}
.bottom-spacer {
  height: 80px;
}
</style>
