<script setup lang="ts">
import { useRouter } from 'vue-router'
import type { Product } from '@/types'

defineProps<{
  product: Product
}>()

const router = useRouter()

function goDetail(id: number) {
  router.push(`/detail/${id}`)
}
</script>

<template>
  <div class="product-card" @click="goDetail(product.id)">
    <div class="img-wrap">
      <img :src="product.images[0]" :alt="product.name" loading="lazy" />
      <span v-if="product.isNew" class="tag tag-new">新品</span>
      <span v-else-if="product.isHot" class="tag tag-hot">热销</span>
      <span v-if="product.originalPrice" class="tag tag-sale">SALE</span>
    </div>
    <div class="info">
      <p class="brand">{{ product.brand }}</p>
      <p class="name">{{ product.name }}</p>
      <div class="price-row">
        <span class="price">¥{{ product.price }}</span>
        <span v-if="product.originalPrice" class="origin">¥{{ product.originalPrice }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.product-card {
  cursor: pointer;
  background: #fff;
  border-radius: 10px;
  overflow: hidden;
  transition: transform 0.2s;
}
.product-card:active {
  transform: scale(0.98);
}
.img-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 4;
  background: var(--color-mist);
  overflow: hidden;
}
.img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.tag {
  position: absolute;
  top: 8px;
  left: 8px;
  font-size: 10px;
  padding: 2px 7px;
  border-radius: 3px;
  font-weight: 600;
  letter-spacing: 0.5px;
}
.tag-new {
  background: var(--color-ink);
  color: #fff;
}
.tag-hot {
  background: var(--color-gold);
  color: #fff;
}
.tag-sale {
  top: 32px;
  background: #c8443a;
  color: #fff;
}
.info {
  padding: 8px 10px 12px;
}
.brand {
  font-size: 10px;
  color: var(--color-muted);
  letter-spacing: 1px;
  margin: 0 0 2px;
  text-transform: uppercase;
}
.name {
  font-size: 12px;
  color: var(--color-ink);
  margin: 0 0 6px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.price-row {
  display: flex;
  align-items: baseline;
  gap: 6px;
}
.price {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-ink);
}
.origin {
  font-size: 11px;
  color: var(--color-muted);
  text-decoration: line-through;
}
</style>
