import type { Message } from '@/types'
import { messageApi } from '@/api'

// 本地静态消息数据（作为 fallback）
export const messages: Message[] = [
  {
    id: 1, type: 'shop', name: 'Stardust 官方旗舰店',
    avatar: '/images/avatar/shop.jpg',
    preview: '【限时特惠】夏季新品上市，全场满 599 减 100，限时 3 天！', time: '10:32', unread: 2,
  },
  {
    id: 2, type: 'account', name: '物流通知',
    avatar: '/images/avatar/logistics.jpg',
    preview: '您的订单 #20240623 已发货，顺丰速运 SF1234567890，预计明日送达。', time: '昨天', unread: 1,
  },
  {
    id: 3, type: 'subscription', name: 'REVOLVE 时尚志',
    avatar: '/images/avatar/subscription.jpg',
    preview: '本周穿搭灵感：法式慵懒风回归，5 套look教你穿出高级感。', time: '昨天', unread: 0,
  },
  {
    id: 4, type: 'shop', name: 'BY FAR 官方店',
    avatar: '/images/avatar/byfar.jpg',
    preview: '您关注的「迷你链条手提包」已补货，现在下单享会员专享价。', time: '周一', unread: 3,
  },
  {
    id: 5, type: 'account', name: '客服小星',
    avatar: '/images/avatar/service.jpg',
    preview: '您好，关于您咨询的尺码问题，S 码胸围 84cm，建议您参考尺码表选择。', time: '周一', unread: 0,
  },
  {
    id: 6, type: 'subscription', name: '新品速报',
    avatar: '/images/avatar/news.jpg',
    preview: 'REFORMATION 春夏系列上新，碎花雪纺连衣裙限时 9 折。', time: '06/20', unread: 0,
  },
  {
    id: 7, type: 'shop', name: 'GANNI 旗舰店',
    avatar: '/images/avatar/ganni.jpg',
    preview: '感谢您的购买！邀请您评价「乐福鞋」，晒单可获 50 积分。', time: '06/18', unread: 0,
  },
  {
    id: 8, type: 'account', name: '售后中心',
    avatar: '/images/avatar/aftersale.jpg',
    preview: '您的退货申请已通过，请将商品寄回至指定地址，退款将在签收后 3 个工作日到账。', time: '06/15', unread: 0,
  },
]

// 从 API 获取消息列表，失败时 fallback 到本地静态数据
export async function fetchMessages(): Promise<Message[]> {
  try {
    return await messageApi.list()
  } catch {
    return messages
  }
}
