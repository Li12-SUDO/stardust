package com.stardust.mapping;

import com.stardust.entity.Message;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

/**
 * 消息 Mapper
 */
@Mapper
public interface MessageMapper {

    /**
     * 查询所有消息
     */
    List<Message> findAll();

    /**
     * 将指定消息标记为已读（unread 置 0）
     */
    int updateUnreadToZero(Long id);
}
