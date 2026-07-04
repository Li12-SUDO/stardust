package com.stardust.service.impl;

import com.stardust.entity.Message;
import com.stardust.mapping.MessageMapper;
import com.stardust.service.MessageService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * 消息服务实现
 */
@Service
@RequiredArgsConstructor
public class MessageServiceImpl implements MessageService {

    private final MessageMapper messageMapper;

    @Override
    public List<Message> getAllMessages() {
        return messageMapper.findAll();
    }

    @Override
    public void markAsRead(Long id) {
        messageMapper.updateUnreadToZero(id);
    }
}
