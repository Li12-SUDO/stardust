import type { Product, Category } from '@/types'
import { productApi, bannerApi } from '@/api'

// 商品分类
export const categories: Category[] = [
  { id: 'dress', name: '连衣裙', icon: '👗' },
  { id: 'top', name: '上装', icon: '👚' },
  { id: 'bottom', name: '下装', icon: '👖' },
  { id: 'shoes', name: '鞋履', icon: '👠' },
  { id: 'bag', name: '包袋', icon: '👜' },
  { id: 'accessory', name: '配饰', icon: '💍' },
]

// 商品数据 - 使用本地图片
export const products: Product[] = [
  {
    id: 1, name: '丝绸吊带连衣裙', brand: 'REVOLVE', price: 1280, originalPrice: 1680,
    images: ['/images/products/1.jpg', '/images/products/1-2.jpg', '/images/products/1-3.jpg'],
    category: 'dress', shipping: '包邮', stock: 28,
    description: '采用 100% 桑蚕丝面料，垂坠感极佳。细吊带设计勾勒锁骨线条，及膝长度优雅百搭，适合约会与晚宴场景。',
    tags: ['新品', '丝绸'], isNew: true,
  },
  {
    id: 2, name: '法式方领泡泡袖上衣', brand: 'FOR LOVE & LEMONS', price: 680,
    images: ['/images/products/2.jpg', '/images/products/2-2.jpg'],
    category: 'top', shipping: '包邮', stock: 45,
    description: '法式方领剪裁，泡泡袖增添浪漫气息。棉质混纺面料透气舒适，搭配高腰下装尽显复古风情。',
    tags: ['热销'], isHot: true,
  },
  {
    id: 3, name: '高腰阔腿西装裤', brand: 'AGOLDE', price: 920, originalPrice: 1180,
    images: ['/images/products/3.jpg', '/images/products/3-2.jpg'],
    category: 'bottom', shipping: '包邮', stock: 33,
    description: '高腰阔腿版型，垂坠西装面料。拉长腿部比例，职场通勤与休闲场合皆宜。',
    isHot: true,
  },
  {
    id: 4, name: '尖头细跟高跟鞋', brand: 'STUART WEITZMAN', price: 2380,
    images: ['/images/products/4.jpg', '/images/products/4-2.jpg'],
    category: 'shoes', shipping: '顺丰包邮', stock: 12,
    description: '经典尖头细跟设计，8cm 跟高拉长腿型。真皮内里舒适贴合，是晚宴与重要场合的必备单品。',
    tags: ['热销'], isHot: true,
  },
  {
    id: 5, name: '迷你链条手提包', brand: 'BY FAR', price: 1680,
    images: ['/images/products/5.jpg', '/images/products/5-2.jpg'],
    category: 'bag', shipping: '包邮', stock: 18,
    description: '复古迷你包型，金属链条肩带。真皮材质，可手提可斜挎，点缀日常穿搭。',
    isNew: true,
  },
  {
    id: 6, name: '珍珠耳坠套装', brand: 'GORJANA', price: 320, originalPrice: 450,
    images: ['/images/products/6.jpg'],
    category: 'accessory', shipping: '包邮', stock: 86,
    description: '天然淡水珍珠搭配 18K 镀金配件，轻盈优雅。三件套装满足不同搭配需求。',
  },
  {
    id: 7, name: '碎花雪纺连衣裙', brand: 'REFORMATION', price: 1180,
    images: ['/images/products/7.jpg', '/images/products/7-2.jpg'],
    category: 'dress', shipping: '包邮', stock: 25,
    description: '浪漫碎花印花，雪纺面料飘逸灵动。V 领设计修饰脸型，是春日出行的理想之选。',
    isNew: true,
  },
  {
    id: 8, name: '针织短款毛衣', brand: 'AGOLDE', price: 580,
    images: ['/images/products/8.jpg'],
    category: 'top', shipping: '包邮', stock: 52,
    description: '软糯针织面料，短款版型搭配高腰下装。多色可选，秋冬叠穿利器。',
  },
  {
    id: 9, name: '修身直筒牛仔裤', brand: 'AGOLDE', price: 780,
    images: ['/images/products/9.jpg'],
    category: 'bottom', shipping: '包邮', stock: 40,
    description: '修身直筒版型，复古水洗工艺。弹力牛仔面料舒适不紧绷，百搭经典。',
    isHot: true,
  },
  {
    id: 10, name: '乐福鞋', brand: 'GANNI', price: 1480,
    images: ['/images/products/10.jpg'],
    category: 'shoes', shipping: '顺丰包邮', stock: 20,
    description: '复古乐福鞋型，真皮材质。厚底设计增高显腿长，通勤休闲两相宜。',
    isNew: true,
  },
  {
    id: 11, name: '托特购物包', brand: 'WANDLER', price: 2680,
    images: ['/images/products/11.jpg'],
    category: 'bag', shipping: '顺丰包邮', stock: 10,
    description: '大容量托特包型，植鞣牛皮。简约廓形兼具实用与质感，职场首选。',
  },
  {
    id: 12, name: '叠戴项链', brand: 'MEJURI', price: 480,
    images: ['/images/products/12.jpg'],
    category: 'accessory', shipping: '包邮', stock: 65,
    description: '18K 镀金叠戴设计，层次丰富不缠绕。日常点睛之笔，送礼佳品。',
  },
  {
    id: 13, name: '缎面吊带裙', brand: 'REVOLVE', price: 980, originalPrice: 1280,
    images: ['/images/products/13.jpg'],
    category: 'dress', shipping: '包邮', stock: 30,
    description: '丝滑缎面材质，斜裁垂坠。细带可调节，内搭外穿皆可，慵懒高级感。',
    isHot: true,
  },
  {
    id: 14, name: '一字肩露肩上衣', brand: 'FOR LOVE & LEMONS', price: 720,
    images: ['/images/products/14.jpg'],
    category: 'top', shipping: '包邮', stock: 38,
    description: '一字肩设计展现锁骨，荷叶边点缀浪漫。雪纺面料轻盈透气。',
    isNew: true,
  },
  {
    id: 15, name: '百褶半身裙', brand: 'GANNI', price: 880,
    images: ['/images/products/15.jpg'],
    category: 'bottom', shipping: '包邮', stock: 42,
    description: '细密百褶工艺，走动间灵动飘逸。高腰版型，搭配针织衫优雅知性。',
  },
  {
    id: 16, name: '老爹运动鞋', brand: 'GANNI', price: 1980,
    images: ['/images/products/16.jpg'],
    category: 'shoes', shipping: '包邮', stock: 22,
    description: '复古老爹鞋型，厚底增高。网面与皮革拼接，舒适缓震，潮流百搭。',
    isHot: true,
  },
  {
    id: 17, name: '腋下斜挎包', brand: 'BY FAR', price: 1980, originalPrice: 2380,
    images: ['/images/products/17.jpg'],
    category: 'bag', shipping: '顺丰包邮', stock: 15,
    description: '复古腋下包型，柔软真皮。磁吸扣开合便捷，容量适中日常通勤适用。',
  },
  {
    id: 18, name: '丝绒发箍', brand: 'GORJANA', price: 180,
    images: ['/images/products/18.jpg'],
    category: 'accessory', shipping: '包邮', stock: 95,
    description: '丝绒包覆发箍，金属装饰点缀。复古优雅，轻松提升造型完整度。',
  },
  {
    id: 19, name: '蕾丝拼接连衣裙', brand: 'REFORMATION', price: 1380,
    images: ['/images/products/19.jpg'],
    category: 'dress', shipping: '包邮', stock: 26,
    description: '蕾丝与雪纺拼接，若隐若现的浪漫。收腰 A 摆设计，修饰身形。',
    isNew: true,
  },
  {
    id: 20, name: '真丝衬衫', brand: 'REVOLVE', price: 880,
    images: ['/images/products/20.jpg'],
    category: 'top', shipping: '包邮', stock: 36,
    description: '100% 真丝面料，光泽细腻。经典衬衫版型，职场与休闲皆可驾驭。',
  },
  {
    id: 21, name: '工装阔腿裤', brand: 'AGOLDE', price: 760,
    images: ['/images/products/21.jpg'],
    category: 'bottom', shipping: '包邮', stock: 44,
    description: '工装风阔腿版型，多口袋设计。棉质斜纹布挺括有型，街头潮流感。',
  },
  {
    id: 22, name: '粗跟短靴', brand: 'STUART WEITZMAN', price: 2180,
    images: ['/images/products/22.jpg'],
    category: 'shoes', shipping: '顺丰包邮', stock: 16,
    description: '粗跟短靴，5cm 跟高稳健舒适。尖头修饰脚型，秋冬搭配利器。',
    isHot: true,
  },
  {
    id: 23, name: '链条钱包', brand: 'WANDLER', price: 1280,
    images: ['/images/products/23.jpg'],
    category: 'bag', shipping: '包邮', stock: 28,
    description: '精致钱包包型，金属链条肩带。卡位与钞位分区合理，小巧实用。',
    isNew: true,
  },
  {
    id: 24, name: '几何耳环', brand: 'MEJURI', price: 280, originalPrice: 380,
    images: ['/images/products/24.jpg'],
    category: 'accessory', shipping: '包邮', stock: 78,
    description: '几何镂空设计，18K 镀金。轻盈不压耳，极简风格点睛之笔。',
  },
  {
    id: 25, name: '针织连衣裙', brand: 'GANNI', price: 1080,
    images: ['/images/products/25.jpg'],
    category: 'dress', shipping: '包邮', stock: 32,
    description: '修身针织版型，勾勒曲线。及膝长度优雅得体，单穿内搭皆宜。',
  },
  {
    id: 26, name: '荷叶边上衣', brand: 'FOR LOVE & LEMONS', price: 620,
    images: ['/images/products/26.jpg'],
    category: 'top', shipping: '包邮', stock: 48,
    description: '荷叶边领口与袖口，浪漫甜美。轻薄面料适合春夏，约会必备。',
    isNew: true,
  },
  {
    id: 27, name: '皮质半裙', brand: 'AGOLDE', price: 980,
    images: ['/images/products/27.jpg'],
    category: 'bottom', shipping: '包邮', stock: 24,
    description: '真皮 A 字半裙，质感高级。高腰包臀版型，搭配针织衫干练利落。',
  },
  {
    id: 28, name: '穆勒凉鞋', brand: 'GANNI', price: 1280,
    images: ['/images/products/28.jpg'],
    category: 'shoes', shipping: '包邮', stock: 30,
    description: '穆勒凉鞋款，一脚蹬便捷。真皮鞋垫舒适，夏日清爽百搭。',
  },
  {
    id: 29, name: '水桶包', brand: 'BY FAR', price: 2280,
    images: ['/images/products/29.jpg'],
    category: 'bag', shipping: '顺丰包邮', stock: 12,
    description: '复古水桶包型，抽绳开合。柔软真皮，容量惊喜，日常出行首选。',
    isHot: true,
  },
  {
    id: 30, name: '手链手表', brand: 'MEJURI', price: 1680,
    images: ['/images/products/30.jpg'],
    category: 'accessory', shipping: '顺丰包邮', stock: 18,
    description: '简约手链表盘，不锈钢表带。石英机芯走时精准，知性优雅。',
    isNew: true,
  },
]

export function getProductById(id: number): Product | undefined {
  return products.find((p) => p.id === id)
}

export function getProductsByCategory(categoryId: string): Product[] {
  return products.filter((p) => p.category === categoryId)
}

export function getHotProducts(): Product[] {
  return products.filter((p) => p.isHot)
}

export function getNewProducts(): Product[] {
  return products.filter((p) => p.isNew)
}

// 首页轮播图 - 使用本地图片
export const banners = [
  { id: 1, image: '/images/banner/1.jpg', title: '盛夏新品', subtitle: 'SUMMER EDIT', link: '/category' },
  { id: 2, image: '/images/banner/2.jpg', title: '热销榜单', subtitle: 'BEST SELLERS', link: '/category' },
  { id: 3, image: '/images/banner/3.jpg', title: '配饰精选', subtitle: 'ACCESSORIES', link: '/category' },
  { id: 4, image: '/images/banner/4.jpg', title: '鞋履专场', subtitle: 'FOOTWEAR', link: '/category' },
]

// ===== 以下为 API 异步获取函数，失败时 fallback 到本地静态数据 =====

export async function fetchProducts(): Promise<Product[]> {
  try {
    return await productApi.list()
  } catch {
    return products
  }
}

export async function fetchProductById(id: number): Promise<Product | undefined> {
  try {
    return await productApi.detail(id)
  } catch {
    return getProductById(id)
  }
}

export async function fetchNewProducts(): Promise<Product[]> {
  try {
    return await productApi.list({ isNew: true })
  } catch {
    return getNewProducts()
  }
}

export async function fetchHotProducts(): Promise<Product[]> {
  try {
    return await productApi.list({ isHot: true })
  } catch {
    return getHotProducts()
  }
}

export async function fetchBanners() {
  try {
    return await bannerApi.list()
  } catch {
    return banners
  }
}

export async function fetchCategories(): Promise<Category[]> {
  try {
    return await productApi.categories()
  } catch {
    return categories
  }
}
