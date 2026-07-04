package com.stardust.dto;

import lombok.Data;

import javax.validation.constraints.Max;
import javax.validation.constraints.Min;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;
import javax.validation.constraints.Size;

/**
 * 评价请求 DTO
 */
@Data
public class ReviewRequest {

    /** 订单ID */
    @NotNull(message = "订单ID不能为空")
    private Long orderId;

    /** 用户ID */
    private Long userId;

    /** 评分（1-5） */
    @NotNull(message = "评分不能为空")
    @Min(value = 1, message = "评分最低为1")
    @Max(value = 5, message = "评分最高为5")
    private Integer rating;

    /** 评价内容 */
    @NotBlank(message = "评价内容不能为空")
    @Size(max = 500, message = "评价内容过长")
    private String content;

    /** 是否匿名 */
    private Boolean anonymous;
}
