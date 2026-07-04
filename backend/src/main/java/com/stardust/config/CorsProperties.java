package com.stardust.config;

import lombok.Data;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

import java.util.Arrays;

/**
 * 跨域配置属性
 * 支持通过环境变量 CORS_ALLOWED_ORIGINS 设置逗号分隔的源列表
 */
@Data
@Component
@ConfigurationProperties(prefix = "cors")
public class CorsProperties {

    /** 允许的前端源（逗号分隔），生产环境通过环境变量覆盖 */
    private String allowedOrigins = "http://localhost:5173";

    public String[] getAllowedOriginsArray() {
        if (allowedOrigins == null || allowedOrigins.trim().isEmpty()) {
            return new String[]{"http://localhost:5173"};
        }
        return Arrays.stream(allowedOrigins.split(","))
                .map(String::trim)
                .filter(s -> !s.isEmpty())
                .toArray(String[]::new);
    }
}
