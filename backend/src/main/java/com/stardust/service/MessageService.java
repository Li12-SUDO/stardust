package com.stardust.service;

import com.stardust.entity.Message;

import java.util.List;

/**
 * 消息服务接口
 */
public interface MessageService {

    /**
     * 查询所有消息
     */
    List<Message> getAllMessages();

    /**
     * 将指定消息标记为已读
     */
    void markAsRead(Long id);
}
