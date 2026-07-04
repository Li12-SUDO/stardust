<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ChevronLeft, Send } from 'lucide-vue-next'

const router = useRouter()

const faqs = [
  { q: '如何查询订单物流？', a: '在「我的-我的订单」中点击对应订单，即可查看实时物流信息。也可在消息页面接收物流通知。' },
  { q: '退换货政策是怎样的？', a: '签收后 7 天内支持无理由退换货，商品需保持原样未穿着、吊牌完整。特殊商品（贴身衣物等）不支持退换。' },
  { q: '如何修改收货地址？', a: '在「我的-收货地址」中编辑或新增地址。订单未发货前可联系客服修改收货地址。' },
  { q: '支持哪些支付方式？', a: '支持微信支付、支付宝、银行卡及花呗分期。会员可使用积分抵扣。' },
  { q: '尺码不合适怎么办？', a: '商品详情页有详细尺码表，也可咨询在线客服获取建议。如收到商品尺码不合适，可在 7 天内申请换货。' },
]

const messages = ref<{ role: 'user' | 'service'; text: string }[]>([
  { role: 'service', text: '您好，欢迎来到 Stardust 客服中心，请问有什么可以帮您？' },
])
const input = ref('')

function send() {
  if (!input.value.trim()) return
  messages.value.push({ role: 'user', text: input.value })
  const userText = input.value
  input.value = ''
  setTimeout(() => {
    messages.value.push({
      role: 'service',
      text: `您的问题「${userText}」已收到，客服小星将尽快为您处理。也可拨打热线 400-888-XXXX。`,
    })
  }, 600)
}

function askFaq(faq: { q: string; a: string }) {
  messages.value.push({ role: 'user', text: faq.q })
  setTimeout(() => {
    messages.value.push({ role: 'service', text: faq.a })
  }, 400)
}
</script>

<template>
  <div class="help-page">
    <header class="help-header">
      <span class="back-btn" @click="router.back()">
        <ChevronLeft :size="22" />
      </span>
      <span class="header-title font-display">客服服务</span>
      <span class="header-right"></span>
    </header>

    <div class="chat-area">
      <div class="msg-flow">
        <div
          v-for="(m, idx) in messages"
          :key="idx"
          class="chat-msg"
          :class="m.role"
        >
          <div class="chat-bubble">{{ m.text }}</div>
        </div>
      </div>

      <div class="faq-section">
        <p class="faq-title">常见问题</p>
        <div class="faq-list">
          <div
            v-for="f in faqs"
            :key="f.q"
            class="faq-item"
            @click="askFaq(f)"
          >
            {{ f.q }}
          </div>
        </div>
      </div>
    </div>

    <div class="input-bar">
      <input v-model="input" type="text" placeholder="输入您的问题..." class="chat-input" @keyup.enter="send" />
      <button class="send-btn" @click="send">
        <Send :size="18" />
      </button>
    </div>
  </div>
</template>

<style scoped>
.help-page {
  min-height: 100vh;
  background: var(--color-paper);
  display: flex;
  flex-direction: column;
  height: 100vh;
}
.help-header {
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
.chat-area {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
}
.msg-flow {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 20px;
}
.chat-msg {
  display: flex;
}
.chat-msg.user {
  justify-content: flex-end;
}
.chat-bubble {
  max-width: 75%;
  padding: 10px 14px;
  border-radius: 14px;
  font-size: 13px;
  line-height: 1.5;
}
.chat-msg.service .chat-bubble {
  background: #fff;
  color: var(--color-ink);
  border-bottom-left-radius: 4px;
}
.chat-msg.user .chat-bubble {
  background: var(--color-ink);
  color: #fff;
  border-bottom-right-radius: 4px;
}
.faq-section {
  background: #fff;
  border-radius: 12px;
  padding: 14px;
}
.faq-title {
  font-size: 13px;
  font-weight: 600;
  margin: 0 0 10px;
}
.faq-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.faq-item {
  font-size: 12px;
  color: #555;
  padding: 8px 10px;
  background: var(--color-mist);
  border-radius: 8px;
  cursor: pointer;
}
.faq-item:active {
  background: var(--color-line);
}
.input-bar {
  display: flex;
  gap: 8px;
  padding: 10px 16px;
  background: rgba(250, 248, 245, 0.98);
  backdrop-filter: blur(12px);
  border-top: 1px solid var(--color-line);
  flex-shrink: 0;
}
.chat-input {
  flex: 1;
  height: 38px;
  padding: 0 14px;
  border: 1px solid var(--color-line);
  border-radius: 19px;
  background: #fff;
  outline: none;
  font-size: 13px;
  font-family: inherit;
}
.send-btn {
  width: 38px;
  height: 38px;
  border: none;
  background: var(--color-ink);
  color: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
</style>
