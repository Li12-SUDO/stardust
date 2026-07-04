<script setup lang="ts">
import { ref, onMounted, nextTick, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ProductCard from '@/components/ProductCard.vue'
import { fetchCategories, fetchProducts } from '@/data/products'
import type { Product, Category } from '@/types'

const route = useRoute()
const router = useRouter()

const activeIndex = ref(0)
const scrollContainer = ref<HTMLElement | null>(null)
const sectionRefs = ref<HTMLElement[]>([])
let isScrolling = false

const categoryList = ref<Category[]>([])
const productList = ref<Product[]>([])

// 按分类分组商品
const grouped = ref<{ id: string; name: string; icon: string; list: Product[] }[]>([])

function buildGrouped() {
  grouped.value = categoryList.value.map((c) => ({
    ...c,
    list: productList.value.filter((p) => p.category === c.id),
  }))
}

function setSectionRef(el: any, idx: number) {
  if (el) sectionRefs.value[idx] = el
}

// 点击左侧菜单，右侧滚动到对应分类
function selectMenu(idx: number) {
  activeIndex.value = idx
  const target = sectionRefs.value[idx]
  if (target && scrollContainer.value) {
    isScrolling = true
    scrollContainer.value.scrollTo({
      top: target.offsetTop - 8,
      behavior: 'smooth',
    })
    setTimeout(() => {
      isScrolling = false
    }, 500)
  }
}

// 右侧滚动时，左侧菜单高亮联动
function onScroll() {
  if (isScrolling) return
  const container = scrollContainer.value
  if (!container) return
  const scrollTop = container.scrollTop
  for (let i = sectionRefs.value.length - 1; i >= 0; i--) {
    const el = sectionRefs.value[i]
    if (el && el.offsetTop - 40 <= scrollTop) {
      activeIndex.value = i
      break
    }
  }
}

onMounted(async () => {
  const [cats, prods] = await Promise.all([fetchCategories(), fetchProducts()])
  categoryList.value = cats as Category[]
  productList.value = prods as Product[]
  buildGrouped()

  // 支持从首页带分类参数跳转
  const cat = route.query.cat as string
  if (cat) {
    const idx = categoryList.value.findIndex((c) => c.id === cat)
    if (idx > -1) {
      nextTick(() => selectMenu(idx))
    }
  }
})

watch(
  () => route.query.cat,
  (cat) => {
    if (cat) {
      const idx = categoryList.value.findIndex((c) => c.id === cat)
      if (idx > -1) nextTick(() => selectMenu(idx))
    }
  },
)
</script>

<template>
  <div class="category-page">
    <!-- 顶部导航 -->
    <header class="cat-header">
      <span class="header-left"></span>
      <span class="header-title font-display">分类</span>
      <span class="header-right"></span>
    </header>

    <div class="cat-body">
      <!-- 左侧菜单栏 -->
      <aside class="cat-menu no-scrollbar">
        <div
          v-for="(c, idx) in grouped"
          :key="c.id"
          class="menu-item"
          :class="{ active: activeIndex === idx }"
          @click="selectMenu(idx)"
        >
          <span class="menu-emoji">{{ c.icon }}</span>
          <span class="menu-name">{{ c.name }}</span>
        </div>
      </aside>

      <!-- 右侧商品列表 -->
      <div ref="scrollContainer" class="cat-list no-scrollbar" @scroll="onScroll">
        <div
          v-for="(c, idx) in grouped"
          :key="c.id"
          :ref="(el) => setSectionRef(el, idx)"
          class="cat-section"
        >
          <div class="cat-section-head">
            <span class="cat-section-emoji">{{ c.icon }}</span>
            <h3 class="cat-section-title font-display">{{ c.name }}</h3>
            <span class="cat-count">{{ c.list.length }} 件</span>
          </div>
          <div class="cat-grid">
            <ProductCard v-for="p in c.list" :key="p.id" :product="p" />
          </div>
        </div>
        <div class="list-end">— 已经到底啦 —</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.category-page {
  display: flex;
  flex-direction: column;
  height: 100vh;
}
.cat-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: rgba(250, 248, 245, 0.96);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--color-line);
  flex-shrink: 0;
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
  letter-spacing: 1px;
}
.header-right {
  width: 32px;
}
.cat-body {
  flex: 1;
  display: flex;
  overflow: hidden;
}
.cat-menu {
  width: 88px;
  flex-shrink: 0;
  background: var(--color-mist);
  overflow-y: auto;
  padding: 8px 0 80px;
}
.menu-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 16px 4px;
  cursor: pointer;
  position: relative;
  transition: all 0.2s;
}
.menu-item.active {
  background: var(--color-paper);
}
.menu-item.active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 3px;
  height: 24px;
  background: var(--color-ink);
  border-radius: 0 2px 2px 0;
}
.menu-emoji {
  font-size: 22px;
}
.menu-name {
  font-size: 11px;
  color: var(--color-muted);
}
.menu-item.active .menu-name {
  color: var(--color-ink);
  font-weight: 600;
}
.cat-list {
  flex: 1;
  overflow-y: auto;
  padding: 12px;
  padding-bottom: 80px;
}
.cat-section {
  margin-bottom: 24px;
}
.cat-section-head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}
.cat-section-emoji {
  font-size: 20px;
}
.cat-section-title {
  font-size: 18px;
  font-weight: 600;
  margin: 0;
}
.cat-count {
  font-size: 11px;
  color: var(--color-muted);
  margin-left: auto;
}
.cat-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}
.list-end {
  text-align: center;
  font-size: 11px;
  color: var(--color-muted);
  padding: 16px 0;
  letter-spacing: 2px;
}
</style>
