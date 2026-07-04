package com.stardust.mapping;

import com.stardust.entity.User;
import org.apache.ibatis.annotations.Mapper;

/**
 * 用户 Mapper
 */
@Mapper
public interface UserMapper {

    /**
     * 根据用户名查询用户
     */
    User findByUsername(String username);

    /**
     * 根据ID查询用户
     */
    User findById(Long id);

    /**
     * 新增用户
     */
    int insert(User user);
}
