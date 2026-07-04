package com.stardust.entity;

import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

/**
 * 订单实体
 */
@Data
public class Order {

    /** 主键ID */
    private Long id;

    /** 订单编号 */
    private String orderNo;

    /** 用户ID */
    private Long userId;

    /** 订单状态 */
    private String status;

    /** 订单总金额 */
    private BigDecimal totalAmount;

    /** 收货地址ID */
    private Long addressId;

    /** 支付方式：wechat/alipay */
    private String paymentMethod;

    /** 订单项列表（非数据库字段） */
    private List<OrderItem> items;

    /** 收货地址（非数据库字段，详情页用） */
    private Address address;

    /** 退货申请（非数据库字段，详情页用） */
    private Refund refund;

    /** 创建时间 */
    private LocalDateTime createdAt;

    /** 更新时间 */
    private LocalDateTime updatedAt;
}
