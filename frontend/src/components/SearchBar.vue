<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Search } from 'lucide-vue-next'

const props = defineProps<{
  placeholder?: string
}>()

const router = useRouter()
const keyword = ref('')

function goSearch() {
  if (keyword.value.trim()) {
    router.push({ path: '/search', query: { q: keyword.value.trim() } })
  } else {
    router.push('/search')
  }
}
</script>

<template>
  <div class="search-bar">
    <Search :size="16" color="var(--color-muted)" />
    <input
      v-model="keyword"
      type="text"
      :placeholder="props.placeholder || '搜索连衣裙、鞋履、包袋...'"
      class="search-input"
      @keyup.enter="goSearch"
    />
    <span class="search-btn" @click="goSearch">搜索</span>
  </div>
</template>

<style scoped>
.search-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 38px;
  padding: 0 12px;
  background: var(--color-mist);
  border-radius: 19px;
  flex: 1;
}
.search-input {
  flex: 1;
  border: none;
  background: transparent;
  outline: none;
  font-size: 13px;
  color: var(--color-ink);
  font-family: inherit;
}
.search-input::placeholder {
  color: var(--color-muted);
}
.search-btn {
  font-size: 13px;
  color: var(--color-gold);
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
}
</style>
