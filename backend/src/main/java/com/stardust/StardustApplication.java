package com.stardust;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Stardust 时尚电商后端启动类
 */
@SpringBootApplication
@MapperScan("com.stardust.mapping")
public class StardustApplication {

    public static void main(String[] args) {
        SpringApplication.run(StardustApplication.class, args);
    }
}
