<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'

const props = defineProps<{
  message: string
  visible: boolean
}>()
const emit = defineEmits<{ (e: 'update:visible', v: boolean): void }>()

const show = ref(false)
let timer: ReturnType<typeof setTimeout> | null = null

watch(
  () => props.visible,
  async (v) => {
    if (v) {
      show.value = true
      await nextTick()
      if (timer) clearTimeout(timer)
      timer = setTimeout(() => {
        show.value = false
        emit('update:visible', false)
      }, 1800)
    }
  },
)
</script>

<template>
  <transition name="fade-slide">
    <div v-if="show" class="toast">
      {{ message }}
    </div>
  </transition>
</template>

<style scoped>
.toast {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: rgba(10, 10, 10, 0.88);
  color: #fff;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 13px;
  z-index: 9999;
  letter-spacing: 0.5px;
  max-width: 80%;
  text-align: center;
}
</style>
