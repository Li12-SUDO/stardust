package com.stardust.entity;

import lombok.Data;

import java.time.LocalDateTime;

/**
 * 消息实体
 */
@Data
public class Message {

    /** 主键ID */
    private Long id;

    /** 消息类型 */
    private String type;

    /** 消息来源名称 */
    private String name;

    /** 头像 */
    private String avatar;

    /** 消息预览内容 */
    private String preview;

    /** 时间描述 */
    private String time;

    /** 未读数量 */
    private Integer unread;

    /** 创建时间 */
    private LocalDateTime createdAt;
}
