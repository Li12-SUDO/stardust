package com.stardust.dto;

import lombok.Data;

import javax.validation.Valid;
import javax.validation.constraints.NotEmpty;
import javax.validation.constraints.NotNull;
import java.math.BigDecimal;
import java.util.List;

/**
 * 订单请求 DTO
 */
@Data
public class OrderRequest {

    /** 用户ID */
    private Long userId;

    /** 收货地址ID */
    private Long addressId;

    /** 订单项列表 */
    @NotEmpty(message = "订单项不能为空")
    @Valid
    private List<OrderItemRequest> items;

    /** 订单总金额 */
    @NotNull(message = "订单总金额不能为空")
    private BigDecimal total;

    /**
     * 订单项请求 DTO
     */
    @Data
    public static class OrderItemRequest {

        /** 商品ID */
        @NotNull(message = "商品ID不能为空")
        private Long productId;

        /** 购买数量 */
        @NotNull(message = "购买数量不能为空")
        private Integer quantity;
    }
}
