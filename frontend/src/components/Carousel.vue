<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'

interface Slide {
  image: string
  title?: string
  subtitle?: string
}

const props = withDefaults(
  defineProps<{
    slides: Slide[]
    interval?: number
    height?: string
    showIndicator?: boolean
  }>(),
  {
    interval: 3500,
    height: '200px',
    showIndicator: true,
  },
)

const current = ref(0)
let timer: ReturnType<typeof setInterval> | null = null

function start() {
  stop()
  if (props.slides.length > 1) {
    timer = setInterval(() => {
      current.value = (current.value + 1) % props.slides.length
    }, props.interval)
  }
}
function stop() {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}
function goTo(idx: number) {
  current.value = idx
  start()
}

watch(() => props.slides, start)

onMounted(start)
onUnmounted(stop)
</script>

<template>
  <div v-if="slides.length" class="carousel" :style="{ height }">
    <transition name="fade-slide" mode="out-in">
      <div class="slide" :key="current" :style="{ backgroundImage: `url(${slides[current]?.image})` }">
        <div v-if="slides[current]?.title || slides[current]?.subtitle" class="slide-overlay">
          <p v-if="slides[current]?.subtitle" class="slide-subtitle">{{ slides[current].subtitle }}</p>
          <p v-if="slides[current]?.title" class="slide-title font-display">{{ slides[current].title }}</p>
        </div>
      </div>
    </transition>
    <div v-if="showIndicator && slides.length > 1" class="indicators">
      <span
        v-for="(_, idx) in slides"
        :key="idx"
        class="indicator"
        :class="{ active: idx === current }"
        @click="goTo(idx)"
      ></span>
    </div>
  </div>
  <div v-else class="carousel carousel-empty" :style="{ height }"></div>
</template>

<style scoped>
.carousel {
  position: relative;
  width: 100%;
  overflow: hidden;
  border-radius: 12px;
  background: var(--color-mist);
}
.carousel-empty {
  display: flex;
  align-items: center;
  justify-content: center;
}
.slide {
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: flex-end;
}
.slide-overlay {
  padding: 16px 20px;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.55));
  width: 100%;
}
.slide-subtitle {
  color: var(--color-gold-soft);
  font-size: 11px;
  letter-spacing: 3px;
  margin: 0 0 4px;
  font-weight: 500;
}
.slide-title {
  color: #fff;
  font-size: 24px;
  margin: 0;
  font-weight: 600;
}
.indicators {
  position: absolute;
  bottom: 10px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 6px;
}
.indicator {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.5);
  transition: all 0.3s;
  cursor: pointer;
}
.indicator.active {
  width: 18px;
  border-radius: 3px;
  background: #fff;
}
</style>
