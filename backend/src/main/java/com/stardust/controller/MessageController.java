package com.stardust.controller;

import com.stardust.common.Result;
import com.stardust.entity.Message;
import com.stardust.service.MessageService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 消息控制器
 */
@RestController
@RequestMapping("/api/messages")
@RequiredArgsConstructor
public class MessageController {

    private final MessageService messageService;

    /**
     * 查询所有消息
     */
    @GetMapping
    public Result<List<Message>> list() {
        return Result.success(messageService.getAllMessages());
    }

    /**
     * 将指定消息标记为已读
     */
    @PutMapping("/{id}/read")
    public Result<Void> markAsRead(@PathVariable Long id) {
        messageService.markAsRead(id);
        return Result.success();
    }
}
