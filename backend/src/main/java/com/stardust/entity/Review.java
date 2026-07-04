package com.stardust.entity;

import lombok.Data;

import java.time.LocalDateTime;

/**
 * 商品评价实体
 */
@Data
public class Review {

    /** 主键ID */
    private Long id;

    /** 订单ID */
    private Long orderId;

    /** 商品ID */
    private Long productId;

    /** 用户ID */
    private Long userId;

    /** 评分（1-5） */
    private Integer rating;

    /** 评价内容 */
    private String content;

    /** 是否匿名 */
    private Boolean anonymous;

    /** 创建时间 */
    private LocalDateTime createdAt;
}
