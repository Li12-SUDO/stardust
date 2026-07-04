package com.stardust.service.impl;

import com.stardust.dto.LoginRequest;
import com.stardust.dto.RegisterRequest;
import com.stardust.entity.User;
import com.stardust.mapping.UserMapper;
import com.stardust.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

/**
 * 用户服务实现
 */
@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserMapper userMapper;
    private final PasswordEncoder passwordEncoder;

    @Override
    public User register(RegisterRequest request) {
        // 校验用户名是否已存在
        User exist = userMapper.findByUsername(request.getUsername());
        if (exist != null) {
            throw new RuntimeException("用户名已存在");
        }
        User user = new User();
        user.setUsername(request.getUsername());
        // 密码使用 BCrypt 哈希后存储，避免明文落库
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setAvatar(request.getAvatar());
        user.setCreatedAt(LocalDateTime.now());
        userMapper.insert(user);
        // 返回前清除密码
        user.setPassword(null);
        return user;
    }

    @Override
    public User login(LoginRequest request) {
        User user = userMapper.findByUsername(request.getUsername());
        if (user == null) {
            throw new RuntimeException("用户名或密码错误");
        }
        // 使用 BCrypt 校验密码，避免明文比对
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("用户名或密码错误");
        }
        // 返回前清除密码
        user.setPassword(null);
        return user;
    }

    @Override
    public User getUserById(Long id) {
        User user = userMapper.findById(id);
        if (user == null) {
            throw new RuntimeException("用户不存在");
        }
        // 返回前清除密码
        user.setPassword(null);
        return user;
    }

    @Override
    public void logout() {
        // 当前未引入会话机制，退出登录为空操作
    }
}
