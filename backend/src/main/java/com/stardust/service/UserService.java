package com.stardust.service;

import com.stardust.dto.LoginRequest;
import com.stardust.dto.RegisterRequest;
import com.stardust.entity.User;

/**
 * 用户服务接口
 */
public interface UserService {

    /**
     * 用户注册
     */
    User register(RegisterRequest request);

    /**
     * 用户登录
     */
    User login(LoginRequest request);

    /**
     * 根据ID查询用户
     */
    User getUserById(Long id);

    /**
     * 退出登录
     */
    void logout();
}
