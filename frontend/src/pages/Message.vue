<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { Search } from 'lucide-vue-next'
import { messageApi } from '@/api'
import { messages as localMessages } from '@/data/messages'
import type { Message } from '@/types'

const router = useRouter()
const list = ref<Message[]>([])

const tabs = [
  { key: 'all', label: '全部' },
  { key: 'shop', label: '店铺' },
  { key: 'account', label: '消息号' },
  { key: 'subscription', label: '订阅号' },
]
const activeTab = ref('all')

const filtered = computed(() => {
  if (activeTab.value === 'all') return list.value
  return list.value.filter((m) => m.type === activeTab.value)
})

const totalUnread = computed(() => list.value.reduce((s, m) => s + m.unread, 0))

// 加载消息列表
onMounted(async () => {
  try {
    list.value = await messageApi.list()
  } catch {
    list.value = [...localMessages]
  }
})

async function openMessage(msg: Message) {
  if (msg.unread > 0) {
    try {
      await messageApi.read(msg.id)
    } catch {
      // 忽略
    }
    msg.unread = 0
  }
  router.push('/help')
}
</script>

<template>
  <div class="message-page">
    <header class="msg-header">
      <span class="header-left"></span>
      <span class="header-title font-display">消息</span>
      <span class="header-right"></span>
    </header>

    <div class="msg-search">
      <Search :size="15" color="var(--color-muted)" />
      <input type="text" placeholder="搜索消息" class="msg-input" />
    </div>

    <div class="msg-tabs">
      <span
        v-for="t in tabs"
        :key="t.key"
        class="msg-tab"
        :class="{ active: activeTab === t.key }"
        @click="activeTab = t.key"
      >
        {{ t.label }}
      </span>
    </div>

    <div class="msg-list">
      <div
        v-for="m in filtered"
        :key="m.id"
        class="msg-item"
        @click="openMessage(m)"
      >
        <div class="msg-avatar-wrap">
          <img :src="m.avatar" :alt="m.name" class="msg-avatar" />
          <span v-if="m.unread > 0" class="unread-badge">{{ m.unread }}</span>
        </div>
        <div class="msg-body">
          <div class="msg-top">
            <span class="msg-name">{{ m.name }}</span>
            <span class="msg-time">{{ m.time }}</span>
          </div>
          <p class="msg-preview">{{ m.preview }}</p>
        </div>
      </div>
      <div v-if="!filtered.length" class="empty">
        <p>暂无消息</p>
      </div>
    </div>
    <div class="bottom-spacer"></div>
  </div>
</template>

<style scoped>
.message-page {
  min-height: 100vh;
  background: var(--color-paper);
}
.msg-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: rgba(250, 248, 245, 0.96);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--color-line);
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
}
.header-right {
  width: 32px;
}
.msg-search {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 12px 16px;
  height: 36px;
  padding: 0 12px;
  background: var(--color-mist);
  border-radius: 18px;
}
.msg-input {
  flex: 1;
  border: none;
  background: transparent;
  outline: none;
  font-size: 13px;
  font-family: inherit;
}
.msg-tabs {
  display: flex;
  gap: 8px;
  padding: 0 16px 12px;
  overflow-x: auto;
}
.msg-tab {
  flex-shrink: 0;
  padding: 6px 16px;
  font-size: 12px;
  border-radius: 16px;
  background: var(--color-mist);
  color: var(--color-muted);
  cursor: pointer;
}
.msg-tab.active {
  background: var(--color-ink);
  color: #fff;
}
.msg-list {
  padding: 0 16px;
}
.msg-item {
  display: flex;
  gap: 12px;
  padding: 14px 0;
  border-bottom: 1px solid var(--color-line);
  cursor: pointer;
}
.msg-avatar-wrap {
  position: relative;
  flex-shrink: 0;
}
.msg-avatar {
  width: 46px;
  height: 46px;
  border-radius: 50%;
  object-fit: cover;
  background: var(--color-mist);
}
.unread-badge {
  position: absolute;
  top: -2px;
  right: -2px;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  background: #c8443a;
  color: #fff;
  font-size: 10px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  border: 2px solid var(--color-paper);
}
.msg-body {
  flex: 1;
  min-width: 0;
}
.msg-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}
.msg-name {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-ink);
}
.msg-time {
  font-size: 11px;
  color: var(--color-muted);
}
.msg-preview {
  font-size: 12px;
  color: var(--color-muted);
  margin: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.empty {
  text-align: center;
  padding: 60px 0;
  color: var(--color-muted);
  font-size: 13px;
}
.bottom-spacer {
  height: 80px;
}
</style>
