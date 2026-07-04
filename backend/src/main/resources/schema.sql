-- 退货/售后申请表
CREATE TABLE IF NOT EXISTS order_refund (
    id BIGINT AUTO_INCREMENT PRIMARY KEY COMMENT '主键ID',
    order_id BIGINT NOT NULL COMMENT '订单ID',
    user_id BIGINT NOT NULL COMMENT '用户ID',
    reason VARCHAR(100) NOT NULL COMMENT '退货原因',
    description VARCHAR(500) COMMENT '问题描述',
    status VARCHAR(20) NOT NULL DEFAULT 'processing' COMMENT '状态：processing-处理中 approved-已通过 rejected-已拒绝 refunded-已退款 cancelled-已撤销',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    INDEX idx_order_id (order_id),
    INDEX idx_user_id (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='退货/售后申请表';

-- 商品评价表
CREATE TABLE IF NOT EXISTS review (
    id BIGINT AUTO_INCREMENT PRIMARY KEY COMMENT '主键ID',
    order_id BIGINT NOT NULL COMMENT '订单ID',
    product_id BIGINT NOT NULL COMMENT '商品ID',
    user_id BIGINT NOT NULL COMMENT '用户ID',
    rating INT NOT NULL DEFAULT 5 COMMENT '评分（1-5）',
    content VARCHAR(500) COMMENT '评价内容',
    anonymous TINYINT(1) DEFAULT 0 COMMENT '是否匿名：0-否 1-是',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    INDEX idx_product_id (product_id),
    INDEX idx_order_id (order_id),
    INDEX idx_user_id (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='商品评价表';

-- orders 表新增支付方式列（如已存在则忽略）
ALTER TABLE orders ADD COLUMN IF NOT EXISTS payment_method VARCHAR(20) COMMENT '支付方式：wechat/alipay' AFTER address_id;
