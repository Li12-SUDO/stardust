<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ChevronLeft, Search, X } from 'lucide-vue-next'
import ProductCard from '@/components/ProductCard.vue'
import { productApi } from '@/api'
import { fetchProducts } from '@/data/products'
import type { Product } from '@/types'

const route = useRoute()
const router = useRouter()
const keyword = ref((route.query.q as string) || '')
const history = ref<string[]>(JSON.parse(localStorage.getItem('stardust_search_history') || '[]'))
const result = ref<Product[]>([])
const hotSearch = ['碎花裙', '乐福鞋', '托特包', '珍珠耳环', '阔腿裤']

// 搜索商品
async function doSearch(k: string) {
  if (!k.trim()) { result.value = []; return }
  try {
    result.value = await productApi.list({ keyword: k })
  } catch {
    // API 不可用时从本地数据搜索
    const all = await fetchProducts()
    const lk = k.toLowerCase()
    result.value = all.filter(
      (p) =>
        p.name.toLowerCase().includes(lk) ||
        p.brand.toLowerCase().includes(lk) ||
        p.category.includes(lk),
    )
  }
}

// 防抖搜索
let timer: ReturnType<typeof setTimeout>
watch(keyword, (k) => {
  clearTimeout(timer)
  timer = setTimeout(() => doSearch(k), 300)
})

function search(k: string) {
  keyword.value = k
  // 保存搜索历史
  if (!history.value.includes(k)) {
    history.value.unshift(k)
    if (history.value.length > 10) history.value.pop()
    localStorage.setItem('stardust_search_history', JSON.stringify(history.value))
  }
}

function clearHistory() {
  history.value = []
  localStorage.removeItem('stardust_search_history')
}
</script>

<template>
  <div class="search-page">
    <header class="search-header">
      <span class="back-btn" @click="router.back()">
        <ChevronLeft :size="22" />
      </span>
      <div class="search-box">
        <Search :size="16" color="var(--color-muted)" />
        <input v-model="keyword" type="text" placeholder="搜索商品" class="search-input" />
        <span v-if="keyword" class="clear-btn" @click="keyword = ''">
          <X :size="14" />
        </span>
      </div>
      <span class="search-text">搜索</span>
    </header>

    <div v-if="!keyword" class="search-suggest">
      <div v-if="history.length" class="block">
        <div class="block-head">
          <span class="block-title">搜索历史</span>
          <span class="clear-all" @click="clearHistory">清空</span>
        </div>
        <div class="tags">
          <span v-for="h in history" :key="h" class="tag" @click="search(h)">{{ h }}</span>
        </div>
      </div>
      <div class="block">
        <div class="block-head">
          <span class="block-title">热门搜索</span>
        </div>
        <div class="tags">
          <span v-for="h in hotSearch" :key="h" class="tag hot" @click="search(h)">{{ h }}</span>
        </div>
      </div>
    </div>

    <div v-else class="search-result">
      <p class="result-count">找到 {{ result.length }} 件相关商品</p>
      <div v-if="result.length" class="result-grid">
        <ProductCard v-for="p in result" :key="p.id" :product="p" />
      </div>
      <div v-else class="no-result">
        <p>未找到相关商品</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.search-page {
  min-height: 100vh;
  background: var(--color-paper);
}
.search-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  background: rgba(250, 248, 245, 0.96);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--color-line);
}
.back-btn {
  display: flex;
  align-items: center;
  cursor: pointer;
}
.search-box {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 0 12px;
  background: var(--color-mist);
  border-radius: 18px;
}
.search-input {
  flex: 1;
  border: none;
  background: transparent;
  outline: none;
  font-size: 13px;
  font-family: inherit;
}
.clear-btn {
  display: flex;
  cursor: pointer;
  color: var(--color-muted);
}
.search-text {
  font-size: 14px;
  color: var(--color-gold);
  cursor: pointer;
}
.search-suggest {
  padding: 20px 16px;
}
.block {
  margin-bottom: 24px;
}
.block-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}
.block-title {
  font-size: 14px;
  font-weight: 600;
}
.clear-all {
  font-size: 12px;
  color: var(--color-muted);
  cursor: pointer;
}
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.tag {
  padding: 6px 14px;
  background: #fff;
  border: 1px solid var(--color-line);
  border-radius: 16px;
  font-size: 12px;
  cursor: pointer;
}
.tag.hot {
  color: var(--color-gold);
  border-color: var(--color-gold-soft);
}
.search-result {
  padding: 16px;
}
.result-count {
  font-size: 12px;
  color: var(--color-muted);
  margin: 0 0 12px;
}
.result-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}
.no-result {
  text-align: center;
  padding: 80px 0;
  color: var(--color-muted);
  font-size: 14px;
}
</style>
