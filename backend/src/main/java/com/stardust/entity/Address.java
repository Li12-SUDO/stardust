package com.stardust.entity;

import lombok.Data;

import java.time.LocalDateTime;

/**
 * 收货地址实体
 */
@Data
public class Address {

    /** 主键ID */
    private Long id;

    /** 用户ID */
    private Long userId;

    /** 收货人姓名 */
    private String name;

    /** 联系电话 */
    private String phone;

    /** 详细地址 */
    private String detail;

    /** 是否默认地址 */
    private Boolean isDefault = false;

    /** 创建时间 */
    private LocalDateTime createdAt;

    /** 更新时间 */
    private LocalDateTime updatedAt;
}
