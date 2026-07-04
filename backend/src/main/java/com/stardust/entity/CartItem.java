package com.stardust.entity;

import lombok.Data;

import java.time.LocalDateTime;

/**
 * 购物车项实体
 */
@Data
public class CartItem {

    /** 主键ID */
    private Long id;

    /** 用户ID */
    private Long userId;

    /** 商品ID */
    private Long productId;

    /** 数量 */
    private Integer quantity;

    /** 是否选中 */
    private Boolean selected = true;

    /** 创建时间 */
    private LocalDateTime createdAt;

    /** 更新时间 */
    private LocalDateTime updatedAt;
}
