<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { useCartStore } from '@/stores/cart'
import Toast from '@/components/Toast.vue'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()
const cartStore = useCartStore()

const isLogin = ref(true)
const username = ref('')
const password = ref('')
const loading = ref(false)
const toastVisible = ref(false)
const toastMsg = ref('')

function showToast(msg: string) {
  toastMsg.value = msg
  toastVisible.value = true
}

async function handleSubmit() {
  if (!username.value.trim() || !password.value.trim()) {
    showToast('请输入用户名和密码')
    return
  }
  loading.value = true
  try {
    if (isLogin.value) {
      await userStore.login(username.value.trim(), password.value)
    } else {
      await userStore.register(username.value.trim(), password.value)
      // 注册成功后自动登录
      await userStore.login(username.value.trim(), password.value)
    }
    showToast(isLogin.value ? '登录成功' : '注册成功')
    // 加载购物车
    if (userStore.userId) {
      cartStore.loadCart(userStore.userId)
    }
    // 跳转到来源页或首页（replace 避免返回到登录页）
    const redirect = (route.query.redirect as string) || '/'
    setTimeout(() => router.replace(redirect), 800)
  } catch (e: any) {
    showToast(e.message || '操作失败，请重试')
  } finally {
    loading.value = false
  }
}

function switchMode() {
  isLogin.value = !isLogin.value
  password.value = ''
}
</script>

<template>
  <div class="login-page">
    <div class="login-card">
      <h1 class="login-title font-display">Stardust</h1>
      <p class="login-subtitle">登录后享受专属购物体验</p>

      <div class="tabs">
        <button
          :class="['tab', { active: isLogin }]"
          @click="switchMode"
        >
          登录
        </button>
        <button
          :class="['tab', { active: !isLogin }]"
          @click="switchMode"
        >
          注册
        </button>
      </div>

      <input
        v-model="username"
        class="input"
        placeholder="用户名"
        autocomplete="username"
      />
      <input
        v-model="password"
        type="password"
        class="input"
        placeholder="密码"
        autocomplete="current-password"
        @keyup.enter="handleSubmit"
      />

      <button
        class="submit-btn"
        :disabled="loading"
        @click="handleSubmit"
      >
        {{ loading ? '请稍候…' : (isLogin ? '登录' : '注册') }}
      </button>

      <p class="switch-hint">
        {{ isLogin ? '还没有账号？' : '已有账号？' }}
        <span class="link" @click="switchMode">
          {{ isLogin ? '立即注册' : '去登录' }}
        </span>
      </p>
    </div>

    <Toast v-model:visible="toastVisible" :message="toastMsg" />
  </div>
</template>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(180deg, var(--color-paper) 0%, var(--color-mist) 100%);
  padding: 24px;
}
.login-card {
  width: 100%;
  max-width: 360px;
  background: #fff;
  border-radius: 20px;
  padding: 40px 28px;
  box-shadow: 0 4px 40px rgba(0, 0, 0, 0.06);
}
.login-title {
  font-size: 32px;
  text-align: center;
  color: var(--color-ink);
  margin: 0 0 4px;
  font-weight: 700;
}
.login-subtitle {
  text-align: center;
  color: var(--color-muted);
  font-size: 13px;
  margin: 0 0 28px;
}
.tabs {
  display: flex;
  margin-bottom: 24px;
  border-radius: 10px;
  background: var(--color-mist);
  padding: 4px;
}
.tab {
  flex: 1;
  padding: 10px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
  background: transparent;
  color: var(--color-muted);
  font-family: inherit;
  transition: all 0.2s;
}
.tab.active {
  background: #fff;
  color: var(--color-ink);
  font-weight: 600;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}
.input {
  width: 100%;
  padding: 14px 16px;
  margin-bottom: 14px;
  border: 1px solid var(--color-line);
  border-radius: 10px;
  font-size: 15px;
  outline: none;
  background: var(--color-paper);
  font-family: inherit;
  box-sizing: border-box;
  transition: border-color 0.2s;
}
.input:focus {
  border-color: var(--color-gold);
}
.submit-btn {
  width: 100%;
  padding: 14px;
  background: #1a1a1a;
  color: #fff;
  border: none;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
  margin-top: 4px;
  transition: opacity 0.2s;
}
.submit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.switch-hint {
  text-align: center;
  margin-top: 20px;
  font-size: 13px;
  color: var(--color-muted);
}
.link {
  color: var(--color-gold);
  cursor: pointer;
  font-weight: 500;
}
</style>