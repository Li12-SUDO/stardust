-- ============================================================
-- Stardust 时尚电商数据库初始化脚本
-- 数据库: MySQL 8.0+
-- 字符集: utf8mb4
-- 项目: Stardust 时尚电商 (Vue3 + SpringBoot + MyBatis)
-- ============================================================

-- ------------------------------------------------------------
-- 1. 创建数据库
-- ------------------------------------------------------------
DROP DATABASE IF EXISTS `stardust`;
CREATE DATABASE `stardust` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `stardust`;

-- ============================================================
-- 2. 建表语句
-- ============================================================

-- ------------------------------------------------------------
-- 2.1 用户表
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `user`;
CREATE TABLE `user` (
  `id`         BIGINT       NOT NULL AUTO_INCREMENT          COMMENT '用户ID',
  `username`   VARCHAR(50)  NOT NULL                         COMMENT '用户名',
  `password`   VARCHAR(100) NOT NULL                         COMMENT '密码（明文存储，不加密）',
  `nickname`   VARCHAR(50)  DEFAULT NULL                     COMMENT '昵称',
  `avatar`     VARCHAR(255) DEFAULT NULL                     COMMENT '头像路径',
  `phone`      VARCHAR(20)  DEFAULT NULL                     COMMENT '手机号',
  `email`      VARCHAR(100) DEFAULT NULL                     COMMENT '邮箱',
  `created_at` DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_username` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户表';

-- ------------------------------------------------------------
-- 2.2 商品分类表
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `category`;
CREATE TABLE `category` (
  `id`         INT          NOT NULL AUTO_INCREMENT          COMMENT '分类ID',
  `code`       VARCHAR(20)  NOT NULL                         COMMENT '分类编码(dress/top/bottom/shoes/bag/accessory)',
  `name`       VARCHAR(50)  NOT NULL                         COMMENT '分类名称',
  `icon`       VARCHAR(20)  DEFAULT NULL                     COMMENT '分类图标(emoji)',
  `sort`       INT          NOT NULL DEFAULT 0               COMMENT '排序(越小越靠前)',
  `created_at` DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_code` (`code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='商品分类表';

-- ------------------------------------------------------------
-- 2.3 商品表
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `product`;
CREATE TABLE `product` (
  `id`             BIGINT        NOT NULL AUTO_INCREMENT      COMMENT '商品ID',
  `name`           VARCHAR(100)  NOT NULL                     COMMENT '商品名称',
  `brand`          VARCHAR(50)   NOT NULL                     COMMENT '品牌',
  `price`          DECIMAL(10,2) NOT NULL                     COMMENT '售价',
  `original_price` DECIMAL(10,2) DEFAULT NULL                 COMMENT '原价(可选)',
  `images`         TEXT          NOT NULL                     COMMENT '商品图片路径(逗号分隔多图)',
  `category_id`    INT           NOT NULL                     COMMENT '分类ID',
  `shipping`       VARCHAR(50)   NOT NULL DEFAULT '包邮'      COMMENT '物流信息',
  `stock`          INT           NOT NULL DEFAULT 0           COMMENT '库存数量',
  `description`    TEXT          NOT NULL                     COMMENT '商品描述',
  `tags`           VARCHAR(255)  DEFAULT NULL                 COMMENT '标签(逗号分隔,可选)',
  `is_hot`         TINYINT(1)    NOT NULL DEFAULT 0           COMMENT '是否热销:0否,1是',
  `is_new`         TINYINT(1)    NOT NULL DEFAULT 0           COMMENT '是否新品:0否,1是',
  `created_at`     DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at`     DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  KEY `idx_category_id` (`category_id`),
  KEY `idx_is_hot` (`is_hot`),
  KEY `idx_is_new` (`is_new`),
  KEY `idx_brand` (`brand`),
  CONSTRAINT `fk_product_category` FOREIGN KEY (`category_id`) REFERENCES `category` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='商品表';

-- ------------------------------------------------------------
-- 2.4 首页轮播图表
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `banner`;
CREATE TABLE `banner` (
  `id`         INT          NOT NULL AUTO_INCREMENT          COMMENT '轮播图ID',
  `image`      VARCHAR(255) NOT NULL                         COMMENT '图片路径',
  `title`      VARCHAR(100) DEFAULT NULL                     COMMENT '标题',
  `subtitle`   VARCHAR(100) DEFAULT NULL                     COMMENT '副标题',
  `link`       VARCHAR(255) DEFAULT NULL                     COMMENT '跳转链接',
  `sort`       INT          NOT NULL DEFAULT 0               COMMENT '排序(越小越靠前)',
  `created_at` DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='首页轮播图表';

-- ------------------------------------------------------------
-- 2.5 收货地址表
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `address`;
CREATE TABLE `address` (
  `id`         BIGINT       NOT NULL AUTO_INCREMENT          COMMENT '地址ID',
  `user_id`    BIGINT       NOT NULL                         COMMENT '用户ID',
  `name`       VARCHAR(50)  NOT NULL                         COMMENT '收货人姓名',
  `phone`      VARCHAR(20)  NOT NULL                         COMMENT '收货人手机号',
  `detail`     VARCHAR(500) NOT NULL                         COMMENT '详细地址',
  `is_default` TINYINT(1)   NOT NULL DEFAULT 0               COMMENT '是否默认地址:0否,1是',
  `created_at` DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`),
  CONSTRAINT `fk_address_user` FOREIGN KEY (`user_id`) REFERENCES `user` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='收货地址表';

-- ------------------------------------------------------------
-- 2.6 购物车表
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `cart`;
CREATE TABLE `cart` (
  `id`         BIGINT   NOT NULL AUTO_INCREMENT              COMMENT '购物车项ID',
  `user_id`    BIGINT   NOT NULL                             COMMENT '用户ID',
  `product_id` BIGINT   NOT NULL                             COMMENT '商品ID',
  `quantity`   INT      NOT NULL DEFAULT 1                   COMMENT '数量',
  `selected`   TINYINT(1) NOT NULL DEFAULT 1                 COMMENT '是否选中:0否,1是',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP   COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_product_id` (`product_id`),
  CONSTRAINT `fk_cart_user` FOREIGN KEY (`user_id`) REFERENCES `user` (`id`),
  CONSTRAINT `fk_cart_product` FOREIGN KEY (`product_id`) REFERENCES `product` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='购物车表';

-- ------------------------------------------------------------
-- 2.7 订单表
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `orders`;
CREATE TABLE `orders` (
  `id`           BIGINT        NOT NULL AUTO_INCREMENT        COMMENT '订单ID',
  `order_no`     VARCHAR(32)   NOT NULL                       COMMENT '订单号',
  `user_id`      BIGINT        NOT NULL                       COMMENT '用户ID',
  `status`       VARCHAR(20)   NOT NULL DEFAULT 'pending'     COMMENT '订单状态:pending待付款/shipping待收货/review待评价/after-sale退货售后/done已完成',
  `total_amount` DECIMAL(10,2) NOT NULL                       COMMENT '订单总金额',
  `address_id`   BIGINT        DEFAULT NULL                   COMMENT '收货地址ID',
  `payment_method` VARCHAR(20) DEFAULT NULL                   COMMENT '支付方式:wechat/alipay',
  `created_at`   DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at`   DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_order_no` (`order_no`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_status` (`status`),
  CONSTRAINT `fk_orders_user` FOREIGN KEY (`user_id`) REFERENCES `user` (`id`),
  CONSTRAINT `fk_orders_address` FOREIGN KEY (`address_id`) REFERENCES `address` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='订单表';

-- ------------------------------------------------------------
-- 2.8 订单项表 (商品快照)
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `order_item`;
CREATE TABLE `order_item` (
  `id`            BIGINT        NOT NULL AUTO_INCREMENT       COMMENT '订单项ID',
  `order_id`      BIGINT        NOT NULL                      COMMENT '订单ID',
  `product_id`    BIGINT        NOT NULL                      COMMENT '商品ID',
  `product_name`  VARCHAR(100)  NOT NULL                      COMMENT '商品名称(快照)',
  `product_image` VARCHAR(255)  NOT NULL                      COMMENT '商品图片(快照)',
  `price`         DECIMAL(10,2) NOT NULL                      COMMENT '商品单价(快照)',
  `quantity`      INT           NOT NULL                      COMMENT '购买数量',
  `created_at`    DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`),
  KEY `idx_order_id` (`order_id`),
  CONSTRAINT `fk_order_item_orders` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='订单项表(商品快照)';

-- ------------------------------------------------------------
-- 2.9 消息表
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `message`;
CREATE TABLE `message` (
  `id`         BIGINT       NOT NULL AUTO_INCREMENT          COMMENT '消息ID',
  `type`       VARCHAR(20)  NOT NULL                         COMMENT '消息类型:shop店铺/account消息号/subscription订阅号',
  `name`       VARCHAR(100) NOT NULL                         COMMENT '消息来源名称',
  `avatar`     VARCHAR(255) NOT NULL                         COMMENT '头像路径',
  `preview`    VARCHAR(500) NOT NULL                         COMMENT '消息预览内容',
  `time`       VARCHAR(20)  NOT NULL                         COMMENT '显示时间(如10:32/昨天/周一/06/20)',
  `unread`     INT          NOT NULL DEFAULT 0               COMMENT '未读消息数',
  `created_at` DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`),
  KEY `idx_type` (`type`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='消息表';

-- ------------------------------------------------------------
-- 2.10 退货/售后申请表
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `order_refund`;
CREATE TABLE `order_refund` (
  `id`          BIGINT       NOT NULL AUTO_INCREMENT     COMMENT '主键ID',
  `order_id`    BIGINT       NOT NULL                    COMMENT '订单ID',
  `user_id`     BIGINT       NOT NULL                    COMMENT '用户ID',
  `reason`      VARCHAR(100) NOT NULL                    COMMENT '退货原因',
  `description` VARCHAR(500) DEFAULT NULL                COMMENT '问题描述',
  `status`      VARCHAR(20)  NOT NULL DEFAULT 'processing' COMMENT '状态:processing/approved/rejected/refunded/cancelled',
  `created_at`  DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at`  DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  KEY `idx_order_id` (`order_id`),
  KEY `idx_user_id` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='退货/售后申请表';

-- ------------------------------------------------------------
-- 2.11 商品评价表
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `review`;
CREATE TABLE `review` (
  `id`         BIGINT       NOT NULL AUTO_INCREMENT     COMMENT '主键ID',
  `order_id`   BIGINT       NOT NULL                    COMMENT '订单ID',
  `product_id` BIGINT       NOT NULL                    COMMENT '商品ID',
  `user_id`    BIGINT       NOT NULL                    COMMENT '用户ID',
  `rating`     INT          NOT NULL DEFAULT 5          COMMENT '评分(1-5)',
  `content`    VARCHAR(500) DEFAULT NULL                 COMMENT '评价内容',
  `anonymous`  TINYINT(1)   DEFAULT 0                   COMMENT '是否匿名:0否1是',
  `created_at` DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`),
  KEY `idx_product_id` (`product_id`),
  KEY `idx_order_id` (`order_id`),
  KEY `idx_user_id` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='商品评价表';


-- ============================================================
-- 3. 初始数据
-- ============================================================

-- ------------------------------------------------------------
-- 3.1 用户数据 (1个测试用户)
-- ------------------------------------------------------------
INSERT INTO `user` (`id`, `username`, `password`, `nickname`, `avatar`, `phone`, `email`) VALUES
(1, 'stardust', '123456', 'Stardust 用户', '/images/avatar/user.jpg', '13800138000', 'stardust@example.com');

-- ------------------------------------------------------------
-- 3.2 商品分类数据 (6个分类)
-- ------------------------------------------------------------
INSERT INTO `category` (`id`, `code`, `name`, `icon`, `sort`) VALUES
(1, 'dress',     '连衣裙', '👗', 1),
(2, 'top',       '上装',   '👚', 2),
(3, 'bottom',    '下装',   '👖', 3),
(4, 'shoes',     '鞋履',   '👠', 4),
(5, 'bag',       '包袋',   '👜', 5),
(6, 'accessory', '配饰',   '💍', 6);

-- ------------------------------------------------------------
-- 3.3 商品数据 (30个商品)
-- ------------------------------------------------------------
INSERT INTO `product` (`id`, `name`, `brand`, `price`, `original_price`, `images`, `category_id`, `shipping`, `stock`, `description`, `tags`, `is_hot`, `is_new`) VALUES
(1,  '丝绸吊带连衣裙',         'REVOLVE',             1280.00, 1680.00, '/images/products/1.jpg,/images/products/1-2.jpg,/images/products/1-3.jpg', 1, '包邮',     28, '采用 100% 桑蚕丝面料，垂坠感极佳。细吊带设计勾勒锁骨线条，及膝长度优雅百搭，适合约会与晚宴场景。', '新品,丝绸',     0, 1),
(2,  '法式方领泡泡袖上衣',     'FOR LOVE & LEMONS',   680.00,  NULL,    '/images/products/2.jpg,/images/products/2-2.jpg',                       2, '包邮',     45, '法式方领剪裁，泡泡袖增添浪漫气息。棉质混纺面料透气舒适，搭配高腰下装尽显复古风情。',           '热销',           1, 0),
(3,  '高腰阔腿西装裤',         'AGOLDE',              920.00,  1180.00, '/images/products/3.jpg,/images/products/3-2.jpg',                       3, '包邮',     33, '高腰阔腿版型，垂坠西装面料。拉长腿部比例，职场通勤与休闲场合皆宜。',                             NULL,             1, 0),
(4,  '尖头细跟高跟鞋',         'STUART WEITZMAN',     2380.00, NULL,    '/images/products/4.jpg,/images/products/4-2.jpg',                       4, '顺丰包邮', 12, '经典尖头细跟设计，8cm 跟高拉长腿型。真皮内里舒适贴合，是晚宴与重要场合的必备单品。',           '热销',           1, 0),
(5,  '迷你链条手提包',         'BY FAR',              1680.00, NULL,    '/images/products/5.jpg,/images/products/5-2.jpg',                       5, '包邮',     18, '复古迷你包型，金属链条肩带。真皮材质，可手提可斜挎，点缀日常穿搭。',                             NULL,             0, 1),
(6,  '珍珠耳坠套装',           'GORJANA',             320.00,  450.00,  '/images/products/6.jpg',                                                6, '包邮',     86, '天然淡水珍珠搭配 18K 镀金配件，轻盈优雅。三件套装满足不同搭配需求。',                           NULL,             0, 0),
(7,  '碎花雪纺连衣裙',         'REFORMATION',         1180.00, NULL,    '/images/products/7.jpg,/images/products/7-2.jpg',                       1, '包邮',     25, '浪漫碎花印花，雪纺面料飘逸灵动。V 领设计修饰脸型，是春日出行的理想之选。',                       NULL,             0, 1),
(8,  '针织短款毛衣',           'AGOLDE',              580.00,  NULL,    '/images/products/8.jpg',                                                2, '包邮',     52, '软糯针织面料，短款版型搭配高腰下装。多色可选，秋冬叠穿利器。',                                   NULL,             0, 0),
(9,  '修身直筒牛仔裤',         'AGOLDE',              780.00,  NULL,    '/images/products/9.jpg',                                                3, '包邮',     40, '修身直筒版型，复古水洗工艺。弹力牛仔面料舒适不紧绷，百搭经典。',                                 NULL,             1, 0),
(10, '乐福鞋',                 'GANNI',               1480.00, NULL,    '/images/products/10.jpg',                                               4, '顺丰包邮', 20, '复古乐福鞋型，真皮材质。厚底设计增高显腿长，通勤休闲两相宜。',                                   NULL,             0, 1),
(11, '托特购物包',             'WANDLER',             2680.00, NULL,    '/images/products/11.jpg',                                               5, '顺丰包邮', 10, '大容量托特包型，植鞣牛皮。简约廓形兼具实用与质感，职场首选。',                                   NULL,             0, 0),
(12, '叠戴项链',               'MEJURI',              480.00,  NULL,    '/images/products/12.jpg',                                               6, '包邮',     65, '18K 镀金叠戴设计，层次丰富不缠绕。日常点睛之笔，送礼佳品。',                                     NULL,             0, 0),
(13, '缎面吊带裙',             'REVOLVE',             980.00,  1280.00, '/images/products/13.jpg',                                               1, '包邮',     30, '丝滑缎面材质，斜裁垂坠。细带可调节，内搭外穿皆可，慵懒高级感。',                                 NULL,             1, 0),
(14, '一字肩露肩上衣',         'FOR LOVE & LEMONS',   720.00,  NULL,    '/images/products/14.jpg',                                               2, '包邮',     38, '一字肩设计展现锁骨，荷叶边点缀浪漫。雪纺面料轻盈透气。',                                         NULL,             0, 1),
(15, '百褶半身裙',             'GANNI',               880.00,  NULL,    '/images/products/15.jpg',                                               3, '包邮',     42, '细密百褶工艺，走动间灵动飘逸。高腰版型，搭配针织衫优雅知性。',                                   NULL,             0, 0),
(16, '老爹运动鞋',             'GANNI',               1980.00, NULL,    '/images/products/16.jpg',                                               4, '包邮',     22, '复古老爹鞋型，厚底增高。网面与皮革拼接，舒适缓震，潮流百搭。',                                   NULL,             1, 0),
(17, '腋下斜挎包',             'BY FAR',              1980.00, 2380.00, '/images/products/17.jpg',                                               5, '顺丰包邮', 15, '复古腋下包型，柔软真皮。磁吸扣开合便捷，容量适中日常通勤适用。',                                 NULL,             0, 0),
(18, '丝绒发箍',               'GORJANA',             180.00,  NULL,    '/images/products/18.jpg',                                               6, '包邮',     95, '丝绒包覆发箍，金属装饰点缀。复古优雅，轻松提升造型完整度。',                                     NULL,             0, 0),
(19, '蕾丝拼接连衣裙',         'REFORMATION',         1380.00, NULL,    '/images/products/19.jpg',                                               1, '包邮',     26, '蕾丝与雪纺拼接，若隐若现的浪漫。收腰 A 摆设计，修饰身形。',                                      NULL,             0, 1),
(20, '真丝衬衫',               'REVOLVE',             880.00,  NULL,    '/images/products/20.jpg',                                               2, '包邮',     36, '100% 真丝面料，光泽细腻。经典衬衫版型，职场与休闲皆可驾驭。',                                   NULL,             0, 0),
(21, '工装阔腿裤',             'AGOLDE',              760.00,  NULL,    '/images/products/21.jpg',                                               3, '包邮',     44, '工装风阔腿版型，多口袋设计。棉质斜纹布挺括有型，街头潮流感。',                                   NULL,             0, 0),
(22, '粗跟短靴',               'STUART WEITZMAN',     2180.00, NULL,    '/images/products/22.jpg',                                               4, '顺丰包邮', 16, '粗跟短靴，5cm 跟高稳健舒适。尖头修饰脚型，秋冬搭配利器。',                                       NULL,             1, 0),
(23, '链条钱包',               'WANDLER',             1280.00, NULL,    '/images/products/23.jpg',                                               5, '包邮',     28, '精致钱包包型，金属链条肩带。卡位与钞位分区合理，小巧实用。',                                     NULL,             0, 1),
(24, '几何耳环',               'MEJURI',              280.00,  380.00,  '/images/products/24.jpg',                                               6, '包邮',     78, '几何镂空设计，18K 镀金。轻盈不压耳，极简风格点睛之笔。',                                         NULL,             0, 0),
(25, '针织连衣裙',             'GANNI',               1080.00, NULL,    '/images/products/25.jpg',                                               1, '包邮',     32, '修身针织版型，勾勒曲线。及膝长度优雅得体，单穿内搭皆宜。',                                       NULL,             0, 0),
(26, '荷叶边上衣',             'FOR LOVE & LEMONS',   620.00,  NULL,    '/images/products/26.jpg',                                               2, '包邮',     48, '荷叶边领口与袖口，浪漫甜美。轻薄面料适合春夏，约会必备。',                                       NULL,             0, 1),
(27, '皮质半裙',               'AGOLDE',              980.00,  NULL,    '/images/products/27.jpg',                                               3, '包邮',     24, '真皮 A 字半裙，质感高级。高腰包臀版型，搭配针织衫干练利落。',                                   NULL,             0, 0),
(28, '穆勒凉鞋',               'GANNI',               1280.00, NULL,    '/images/products/28.jpg',                                               4, '包邮',     30, '穆勒凉鞋款，一脚蹬便捷。真皮鞋垫舒适，夏日清爽百搭。',                                           NULL,             0, 0),
(29, '水桶包',                 'BY FAR',              2280.00, NULL,    '/images/products/29.jpg',                                               5, '顺丰包邮', 12, '复古水桶包型，抽绳开合。柔软真皮，容量惊喜，日常出行首选。',                                     NULL,             1, 0),
(30, '手链手表',               'MEJURI',              1680.00, NULL,    '/images/products/30.jpg',                                               6, '顺丰包邮', 18, '简约手链表盘，不锈钢表带。石英机芯走时精准，知性优雅。',                                         NULL,             0, 1);

-- ------------------------------------------------------------
-- 3.4 首页轮播图数据 (4个)
-- ------------------------------------------------------------
INSERT INTO `banner` (`id`, `image`, `title`, `subtitle`, `link`, `sort`) VALUES
(1, '/images/banner/1.jpg', '盛夏新品',   'SUMMER EDIT',   '/category', 1),
(2, '/images/banner/2.jpg', '热销榜单',   'BEST SELLERS',  '/category', 2),
(3, '/images/banner/3.jpg', '配饰精选',   'ACCESSORIES',   '/category', 3),
(4, '/images/banner/4.jpg', '鞋履专场',   'FOOTWEAR',      '/category', 4);

-- ------------------------------------------------------------
-- 3.5 收货地址数据（不预填测试地址，由用户自行添加）
-- ------------------------------------------------------------

-- ------------------------------------------------------------
-- 3.6 购物车数据 (3条记录)
-- ------------------------------------------------------------
INSERT INTO `cart` (`id`, `user_id`, `product_id`, `quantity`, `selected`) VALUES
(1, 1, 2,  1, 1),
(2, 1, 7,  2, 1),
(3, 1, 16, 1, 0);

-- ------------------------------------------------------------
-- 3.7 订单数据 (4个订单, 不同状态)
-- ------------------------------------------------------------
INSERT INTO `orders` (`id`, `order_no`, `user_id`, `status`, `total_amount`, `address_id`, `created_at`) VALUES
(1, '202406230001', 1, 'pending',  1280.00, 1, '2024-06-23 10:00:00'),
(2, '202406220002', 1, 'shipping', 4060.00, 1, '2024-06-22 14:00:00'),
(3, '202406200003', 1, 'review',   1480.00, 2, '2024-06-20 09:00:00'),
(4, '202406150004', 1, 'done',     1700.00, 1, '2024-06-15 16:00:00');

-- ------------------------------------------------------------
-- 3.8 订单项数据 (商品快照)
-- ------------------------------------------------------------
INSERT INTO `order_item` (`id`, `order_id`, `product_id`, `product_name`, `product_image`, `price`, `quantity`) VALUES
-- 订单1: 丝绸吊带连衣裙
(1, 1, 1,  '丝绸吊带连衣裙', '/images/products/1.jpg',  1280.00, 1),
-- 订单2: 尖头细跟高跟鞋 + 迷你链条手提包
(2, 2, 4,  '尖头细跟高跟鞋', '/images/products/4.jpg',  2380.00, 1),
(3, 2, 5,  '迷你链条手提包', '/images/products/5.jpg',  1680.00, 1),
-- 订单3: 乐福鞋
(4, 3, 10, '乐福鞋',         '/images/products/10.jpg', 1480.00, 1),
-- 订单4: 高腰阔腿西装裤 + 修身直筒牛仔裤
(5, 4, 3,  '高腰阔腿西装裤', '/images/products/3.jpg',  920.00,  1),
(6, 4, 9,  '修身直筒牛仔裤', '/images/products/9.jpg',  780.00,  1);

-- ------------------------------------------------------------
-- 3.9 消息数据 (8条消息)
-- ------------------------------------------------------------
INSERT INTO `message` (`id`, `type`, `name`, `avatar`, `preview`, `time`, `unread`) VALUES
(1, 'shop',         'Stardust 官方旗舰店', '/images/avatar/shop.jpg',         '【限时特惠】夏季新品上市，全场满 599 减 100，限时 3 天！',                       '10:32', 2),
(2, 'account',      '物流通知',             '/images/avatar/logistics.jpg',    '您的订单 #20240623 已发货，顺丰速运 SF1234567890，预计明日送达。',               '昨天',  1),
(3, 'subscription', 'REVOLVE 时尚志',       '/images/avatar/subscription.jpg', '本周穿搭灵感：法式慵懒风回归，5 套look教你穿出高级感。',                        '昨天',  0),
(4, 'shop',         'BY FAR 官方店',        '/images/avatar/byfar.jpg',        '您关注的「迷你链条手提包」已补货，现在下单享会员专享价。',                       '周一',  3),
(5, 'account',      '客服小星',             '/images/avatar/service.jpg',      '您好，关于您咨询的尺码问题，S 码胸围 84cm，建议您参考尺码表选择。',              '周一',  0),
(6, 'subscription', '新品速报',             '/images/avatar/news.jpg',         'REFORMATION 春夏系列上新，碎花雪纺连衣裙限时 9 折。',                            '06/20', 0),
(7, 'shop',         'GANNI 旗舰店',         '/images/avatar/ganni.jpg',        '感谢您的购买！邀请您评价「乐福鞋」，晒单可获 50 积分。',                         '06/18', 0),
(8, 'account',      '售后中心',             '/images/avatar/aftersale.jpg',    '您的退货申请已通过，请将商品寄回至指定地址，退款将在签收后 3 个工作日到账。',     '06/15', 0);

-- ============================================================
-- 初始化完成
-- ============================================================
