package com.stardust.entity;

import lombok.Data;

import java.time.LocalDateTime;

/**
 * 轮播图实体
 */
@Data
public class Banner {

    /** 主键ID */
    private Integer id;

    /** 图片地址 */
    private String image;

    /** 标题 */
    private String title;

    /** 副标题 */
    private String subtitle;

    /** 跳转链接 */
    private String link;

    /** 排序 */
    private Integer sort;

    /** 创建时间 */
    private LocalDateTime createdAt;
}
