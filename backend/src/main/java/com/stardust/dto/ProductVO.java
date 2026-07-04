package com.stardust.dto;

import lombok.Data;

import java.math.BigDecimal;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

/**
 * 商品视图对象 VO
 * 将数据库中逗号分隔的 images、tags 字段转换为 List
 */
@Data
public class ProductVO {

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

    /** 图片地址列表（由逗号分隔字符串转换而来） */
    private List<String> images;

    /** 分类ID */
    private Integer categoryId;

    /** 配送信息 */
    private String shipping;

    /** 库存 */
    private Integer stock;

    /** 商品描述 */
    private String description;

    /** 标签列表（由逗号分隔字符串转换而来） */
    private List<String> tags;

    /** 是否热销 */
    private Boolean isHot;

    /** 是否新品 */
    private Boolean isNew;

    /**
     * 将逗号分隔字符串拆分为列表
     *
     * @param csv 逗号分隔字符串
     * @return 字符串列表，空值返回空集合
     */
    public static List<String> split(String csv) {
        if (csv == null || csv.trim().isEmpty()) {
            return Collections.emptyList();
        }
        return Arrays.stream(csv.split(","))
                .map(String::trim)
                .collect(Collectors.toList());
    }
}
