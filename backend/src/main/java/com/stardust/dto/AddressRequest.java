package com.stardust.dto;

import lombok.Data;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;
import javax.validation.constraints.Pattern;
import javax.validation.constraints.Size;

/**
 * 收货地址请求 DTO
 */
@Data
public class AddressRequest {

    /** 用户ID */
    private Long userId;

    /** 收货人姓名 */
    @NotBlank(message = "收货人姓名不能为空")
    @Size(max = 30, message = "收货人姓名过长")
    private String name;

    /** 联系电话 */
    @NotBlank(message = "联系电话不能为空")
    @Pattern(regexp = "^1\\d{10}$", message = "手机号格式不正确")
    private String phone;

    /** 详细地址 */
    @NotBlank(message = "详细地址不能为空")
    @Size(max = 200, message = "详细地址过长")
    private String detail;

    /** 是否默认地址 */
    @NotNull(message = "是否默认地址不能为空")
    private Boolean isDefault;
}
