package com.stardust.entity;

import lombok.Data;

import java.math.BigDecimal;

/**
 * 商品实体
 */
@Data
public class Product {

    /** 主键ID */
    private Long id;

    /** 商品名称 */
    private String name;

    /** 品牌 */
    private String brand;

    /** 售价 */
    private BigDecimal price;

    /** 原价 */
    private BigDecimal originalPrice;

    /** 图片地址（逗号分隔多图） */
    private String images;

    /** 分类ID */
    private Integer categoryId;

    /** 配送信息 */
    private String shipping;

    /** 库存 */
    private Integer stock;

    /** 商品描述 */
    private String description;

    /** 标签（逗号分隔） */
    private String tags;

    /** 是否热销 */
    private Boolean isHot = false;

    /** 是否新品 */
    private Boolean isNew = false;
}
