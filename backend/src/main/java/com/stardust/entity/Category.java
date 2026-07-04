package com.stardust.entity;

import lombok.Data;

import java.time.LocalDateTime;

/**
 * 商品分类实体
 */
@Data
public class Category {

    /** 主键ID */
    private Integer id;

    /** 分类编码 */
    private String code;

    /** 分类名称 */
    private String name;

    /** 分类图标 */
    private String icon;

    /** 排序 */
    private Integer sort;

    /** 创建时间 */
    private LocalDateTime createdAt;
}
