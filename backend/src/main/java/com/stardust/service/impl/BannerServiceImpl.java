package com.stardust.service.impl;

import com.stardust.entity.Banner;
import com.stardust.mapping.BannerMapper;
import com.stardust.service.BannerService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * 轮播图服务实现
 */
@Service
@RequiredArgsConstructor
public class BannerServiceImpl implements BannerService {

    private final BannerMapper bannerMapper;

    @Override
    public List<Banner> getAllBanners() {
        return bannerMapper.findAll();
    }
}
