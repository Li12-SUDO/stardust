package com.stardust.mapping;

import com.stardust.entity.Banner;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

/**
 * 轮播图 Mapper
 */
@Mapper
public interface BannerMapper {

    /**
     * 查询所有轮播图
     */
    List<Banner> findAll();
}
