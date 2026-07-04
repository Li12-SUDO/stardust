package com.stardust.mapping;

import com.stardust.entity.Category;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

/**
 * 商品分类 Mapper
 */
@Mapper
public interface CategoryMapper {

    /**
     * 查询所有分类
     */
    List<Category> findAll();
}
