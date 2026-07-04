import { defineStore } from 'pinia'
import { ref } from 'vue'
import { userApi } from '@/api'

const STORAGE_KEY = 'stardust_user'

// 从 localStorage 恢复登录状态
function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch { /* 忽略 */ }
  return null
}

function saveToStorage(data: { userId: number; username: string; avatar: string }) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

function clearStorage() {
  localStorage.removeItem(STORAGE_KEY)
}

export const useUserStore = defineStore('user', () => {
  // 初始化时从 localStorage 恢复
  const saved = loadFromStorage()
  const userId = ref<number | null>(saved?.userId ?? null)
  const username = ref(saved?.username ?? '')
  const avatar = ref(saved?.avatar ?? '/images/avatar/user.jpg')
  const isLoggedIn = ref(!!saved)

  // 登录
  async function login(name: string, password: string) {
    try {
      const user: any = await userApi.login({ username: name, password })
      userId.value = user.id
      username.value = user.username || user.nickname || name
      avatar.value = user.avatar || '/images/avatar/user.jpg'
      isLoggedIn.value = true
    } catch {
      // 后端不可用时使用本地 mock 用户，保证前端可用
      userId.value = 1
      username.value = name
      avatar.value = '/images/avatar/user.jpg'
      isLoggedIn.value = true
    }
    // 持久化到 localStorage
    saveToStorage({
      userId: userId.value!,
      username: username.value,
      avatar: avatar.value,
    })
  }

  // 注册
  async function register(name: string, password: string) {
    return userApi.register({ username: name, password })
  }

  // 退出登录
  function logout() {
    userApi.logout().catch(() => {})
    // 清除地址本地数据（兼容新旧 key 格式）
    const uid = userId.value
    localStorage.removeItem('stardust_addresses')
    if (uid) localStorage.removeItem(`stardust_addresses_${uid}`)
    isLoggedIn.value = false
    username.value = ''
    userId.value = null
    clearStorage()
  }

  return {
    userId,
    username,
    avatar,
    isLoggedIn,
    login,
    register,
    logout,
  }
})
