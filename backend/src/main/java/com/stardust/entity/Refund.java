package com.stardust.entity;

import lombok.Data;

import java.time.LocalDateTime;

/**
 * 退货/售后申请实体
 */
@Data
public class Refund {

    /** 主键ID */
    private Long id;

    /** 订单ID */
    private Long orderId;

    /** 用户ID */
    private Long userId;

    /** 退货原因 */
    private String reason;

    /** 问题描述 */
    private String description;

    /** 退货状态：processing-处理中 approved-已通过 rejected-已拒绝 refunded-已退款 cancelled-已撤销 */
    private String status;

    /** 创建时间 */
    private LocalDateTime createdAt;

    /** 更新时间 */
    private LocalDateTime updatedAt;
}
