<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ChevronLeft, MapPin, Edit3, Trash2 } from 'lucide-vue-next'
import { addressApi } from '@/api'
import { useUserStore } from '@/stores/user'
import type { Address } from '@/types'
import Toast from '@/components/Toast.vue'

const router = useRouter()
const userStore = useUserStore()

const addresses = ref<Address[]>([])
const toastVisible = ref(false)
const toastMsg = ref('')

// 编辑/新增弹窗状态
const editing = ref(false)
const editingAddr = ref<Address | null>(null)
const form = ref({ name: '', phone: '', detail: '', isDefault: false })

function showToast(msg: string) {
  toastMsg.value = msg
  toastVisible.value = true
}

const STORAGE_KEY = 'stardust_addresses'

// 按用户区分的存储 key
function storageKey() {
  const uid = userStore.userId || 0
  return `${STORAGE_KEY}_${uid}`
}

// 从本地存储加载
function loadLocal(): Address[] {
  try {
    const raw = localStorage.getItem(storageKey())
    if (raw) return JSON.parse(raw)
  } catch { /* 忽略 */ }
  return []
}

// 保存到本地存储
function saveLocal(list: Address[]) {
  localStorage.setItem(storageKey(), JSON.stringify(list))
}

// 返回上一页，无历史则回首页
function goBack() {
  if (window.history.length > 1) {
    router.back()
  } else {
    router.push('/')
  }
}

onMounted(async () => {
  const uid = userStore.userId || 1
  try {
    const data = await addressApi.list(uid)
    if (data && data.length) {
      addresses.value = data
      saveLocal(data)
    } else {
      addresses.value = loadLocal()
    }
  } catch {
    addresses.value = loadLocal()
  }
})

// 打开新增弹窗
function openAdd() {
  editingAddr.value = null
  form.value = { name: '', phone: '', detail: '', isDefault: addresses.value.length === 0 }
  editing.value = true
}

// 打开编辑弹窗
function openEdit(addr: Address) {
  editingAddr.value = addr
  form.value = { name: addr.name, phone: addr.phone, detail: addr.detail, isDefault: addr.isDefault }
  editing.value = true
}

// 关闭弹窗
function closeEdit() {
  editing.value = false
  editingAddr.value = null
}

// 保存地址（新增或编辑）
async function saveAddress() {
  const { name, phone, detail } = form.value
  if (!name.trim()) { showToast('请输入收货人姓名'); return }
  if (!phone.trim()) { showToast('请输入联系电话'); return }
  if (!detail.trim()) { showToast('请输入详细地址'); return }

  const uid = userStore.userId || 1

  if (editingAddr.value) {
    // 编辑
    const id = editingAddr.value.id
    const updated: Address = { ...editingAddr.value, name, phone, detail, isDefault: form.value.isDefault }
    try {
      await addressApi.update(id, updated)
    } catch { /* 后端不可用，本地更新 */ }
    const idx = addresses.value.findIndex((a) => a.id === id)
    if (idx > -1) addresses.value[idx] = updated
  } else {
    // 新增
    const newAddr: Address = {
      id: Date.now(),
      name,
      phone,
      detail,
      isDefault: form.value.isDefault,
    }
    try {
      const created = await addressApi.add({ userId: uid, ...newAddr })
      if (created && created.id) newAddr.id = created.id
    } catch { /* 后端不可用，用本地ID */ }
    addresses.value.push(newAddr)
  }

  // 设为默认时，取消其他默认
  if (form.value.isDefault) {
    addresses.value.forEach((a) => {
      a.isDefault = editingAddr.value ? (a.id === editingAddr.value!.id) : (a.id === addresses.value[addresses.value.length - 1].id)
    })
  }

  saveLocal(addresses.value)
  showToast(editingAddr.value ? '修改成功' : '添加成功')
  closeEdit()
}

// 删除地址
async function deleteAddr(id: number) {
  try {
    await addressApi.remove(id)
  } catch (e) {
    const msg = e instanceof Error ? e.message : ''
    if (!msg.includes('Network Error') && !msg.includes('timeout') && !msg.includes('网络错误')) {
      showToast('删除失败：' + msg)
      return
    }
    // 后端不可用（网络错误），允许纯前端本地删除
  }
  const idx = addresses.value.findIndex((a) => a.id === id)
  if (idx > -1) {
    const wasDefault = addresses.value[idx].isDefault
    addresses.value.splice(idx, 1)
    // 删除的是默认地址时，将第一个设为默认
    if (wasDefault && addresses.value.length > 0) {
      addresses.value[0].isDefault = true
    }
  }
  saveLocal(addresses.value)
  showToast('已删除')
}

// 设为默认
async function setDefault(id: number) {
  addresses.value.forEach((a) => (a.isDefault = a.id === id))
  const addr = addresses.value.find((a) => a.id === id)
  if (addr) {
    try {
      await addressApi.update(id, addr)
    } catch { /* 忽略 */ }
  }
  saveLocal(addresses.value)
  showToast('已设为默认')
}
</script>

<template>
  <div class="address-page">
    <header class="addr-header">
      <span class="back-btn" @click="goBack">
        <ChevronLeft :size="22" />
      </span>
      <span class="header-title font-display">收货地址</span>
      <span class="header-right"></span>
    </header>

    <div class="addr-list" v-if="addresses.length">
      <div v-for="a in addresses" :key="a.id" class="addr-card">
        <div class="addr-info">
          <div class="addr-name-row">
            <span class="addr-name">{{ a.name }}</span>
            <span class="addr-phone">{{ a.phone }}</span>
            <span v-if="a.isDefault" class="default-tag">默认</span>
          </div>
          <p class="addr-detail">
            <MapPin :size="13" color="var(--color-gold)" />
            {{ a.detail }}
          </p>
        </div>
        <div class="addr-actions">
          <span v-if="!a.isDefault" class="addr-action" @click="setDefault(a.id)">设为默认</span>
          <span class="addr-action edit" @click="openEdit(a)">
            <Edit3 :size="14" /> 编辑
          </span>
          <span class="addr-action delete" @click="deleteAddr(a.id)">
            <Trash2 :size="14" /> 删除
          </span>
        </div>
      </div>
    </div>

    <div v-else class="empty-state">
      <p class="empty-text">暂无收货地址</p>
      <p class="empty-hint">添加地址后可快速下单</p>
    </div>

    <button class="add-address-btn" @click="openAdd">+ 新增收货地址</button>

    <!-- 编辑/新增弹窗 -->
    <transition name="slide-up">
      <div v-if="editing" class="modal-mask" @click.self="closeEdit">
        <div class="modal-content">
          <div class="modal-header">
            <span class="modal-title">{{ editingAddr ? '编辑地址' : '新增地址' }}</span>
            <span class="modal-close" @click="closeEdit">✕</span>
          </div>
          <div class="modal-body">
            <div class="form-item">
              <label class="form-label">收货人</label>
              <input v-model="form.name" class="form-input" placeholder="请输入姓名" />
            </div>
            <div class="form-item">
              <label class="form-label">手机号</label>
              <input v-model="form.phone" class="form-input" placeholder="请输入手机号" maxlength="11" />
            </div>
            <div class="form-item">
              <label class="form-label">详细地址</label>
              <textarea v-model="form.detail" class="form-textarea" placeholder="请输入详细地址" rows="3"></textarea>
            </div>
            <label class="default-row">
              <span>设为默认地址</span>
              <span class="switch" :class="{ on: form.isDefault }" @click="form.isDefault = !form.isDefault">
                <span class="switch-dot"></span>
              </span>
            </label>
          </div>
          <div class="modal-footer">
            <button class="modal-btn cancel" @click="closeEdit">取消</button>
            <button class="modal-btn confirm" @click="saveAddress">保存</button>
          </div>
        </div>
      </div>
    </transition>

    <Toast v-model:visible="toastVisible" :message="toastMsg" />
  </div>
</template>

<style scoped>
.address-page {
  min-height: 100vh;
  background: var(--color-paper);
  padding-bottom: 90px;
}
.addr-header {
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
.addr-list {
  padding: 12px 16px;
}
.addr-card {
  background: #fff;
  border-radius: 12px;
  padding: 14px;
  margin-bottom: 10px;
}
.addr-info {
  margin-bottom: 10px;
}
.addr-name-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 6px;
}
.addr-name {
  font-size: 15px;
  font-weight: 600;
}
.addr-phone {
  font-size: 13px;
  color: var(--color-muted);
}
.default-tag {
  font-size: 10px;
  padding: 1px 6px;
  background: var(--color-ink);
  color: #fff;
  border-radius: 3px;
}
.addr-detail {
  font-size: 13px;
  color: #555;
  margin: 0;
  display: flex;
  align-items: flex-start;
  gap: 4px;
  line-height: 1.5;
}
.addr-actions {
  display: flex;
  gap: 16px;
  padding-top: 10px;
  border-top: 1px solid var(--color-line);
}
.addr-action {
  font-size: 12px;
  color: var(--color-muted);
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 3px;
}
.addr-action.edit {
  color: var(--color-gold);
}
.addr-action.delete {
  color: #c8443a;
}
.empty-state {
  text-align: center;
  padding: 80px 0;
}
.empty-text {
  font-size: 15px;
  color: var(--color-ink);
  margin: 0 0 6px;
}
.empty-hint {
  font-size: 13px;
  color: var(--color-muted);
  margin: 0;
}
.add-address-btn {
  position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  width: calc(100% - 32px);
  max-width: 448px;
  height: 44px;
  background: var(--color-ink);
  color: #fff;
  border: none;
  border-radius: 22px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
  z-index: 50;
}

/* 弹窗 */
.modal-mask {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  z-index: 200;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}
.modal-content {
  width: 100%;
  max-width: 480px;
  background: #fff;
  border-radius: 16px 16px 0 0;
  padding: 0 0 env(safe-area-inset-bottom);
  animation: slideIn 0.25s ease;
}
@keyframes slideIn {
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
}
.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  border-bottom: 1px solid var(--color-line);
}
.modal-title {
  font-size: 16px;
  font-weight: 600;
}
.modal-close {
  font-size: 18px;
  color: var(--color-muted);
  cursor: pointer;
  padding: 0 4px;
}
.modal-body {
  padding: 16px;
}
.form-item {
  margin-bottom: 16px;
}
.form-label {
  display: block;
  font-size: 13px;
  color: var(--color-muted);
  margin-bottom: 6px;
}
.form-input {
  width: 100%;
  height: 42px;
  padding: 0 12px;
  border: 1px solid var(--color-line);
  border-radius: 8px;
  font-size: 15px;
  outline: none;
  background: var(--color-paper);
  font-family: inherit;
  box-sizing: border-box;
  transition: border-color 0.2s;
}
.form-input:focus {
  border-color: var(--color-gold);
}
.form-textarea {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid var(--color-line);
  border-radius: 8px;
  font-size: 15px;
  outline: none;
  background: var(--color-paper);
  font-family: inherit;
  box-sizing: border-box;
  resize: none;
  transition: border-color 0.2s;
}
.form-textarea:focus {
  border-color: var(--color-gold);
}
.default-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 0;
  font-size: 14px;
  cursor: pointer;
}
.switch {
  width: 44px;
  height: 24px;
  border-radius: 12px;
  background: var(--color-line);
  position: relative;
  transition: background 0.25s;
}
.switch.on {
  background: #4a7c59;
}
.switch-dot {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #fff;
  transition: transform 0.25s;
}
.switch.on .switch-dot {
  transform: translateX(20px);
}
.modal-footer {
  display: flex;
  gap: 10px;
  padding: 0 16px 20px;
}
.modal-btn {
  flex: 1;
  height: 44px;
  border: none;
  border-radius: 22px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
}
.modal-btn.cancel {
  background: var(--color-mist);
  color: var(--color-ink);
}
.modal-btn.confirm {
  background: var(--color-ink);
  color: #fff;
}

.slide-up-enter-active,
.slide-up-leave-active {
  transition: opacity 0.2s;
}
.slide-up-enter-from,
.slide-up-leave-to {
  opacity: 0;
}
</style>
