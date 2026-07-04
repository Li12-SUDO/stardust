package com.stardust.service;

import com.stardust.entity.Banner;

import java.util.List;

/**
 * 轮播图服务接口
 */
public interface BannerService {

    /**
     * 查询所有轮播图
     */
    List<Banner> getAllBanners();
}
