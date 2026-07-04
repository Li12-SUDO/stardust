package com.stardust.controller;

import com.stardust.common.Result;
import com.stardust.entity.Banner;
import com.stardust.service.BannerService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * 轮播图控制器
 */
@RestController
@RequestMapping("/api/banners")
@RequiredArgsConstructor
public class BannerController {

    private final BannerService bannerService;

    /**
     * 查询所有轮播图
     */
    @GetMapping
    public Result<List<Banner>> list() {
        return Result.success(bannerService.getAllBanners());
    }
}
