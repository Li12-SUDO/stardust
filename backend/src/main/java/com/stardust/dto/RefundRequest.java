package com.stardust.dto;

import lombok.Data;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;
import javax.validation.constraints.Size;

/**
 * 退货请求 DTO
 */
@Data
public class RefundRequest {

    /** 订单ID */
    @NotNull(message = "订单ID不能为空")
    private Long orderId;

    /** 用户ID */
    private Long userId;

    /** 退货原因 */
    @NotBlank(message = "退货原因不能为空")
    @Size(max = 100, message = "退货原因过长")
    private String reason;

    /** 问题描述 */
    @Size(max = 500, message = "问题描述过长")
    private String description;
}
