package com.stardust.service;

import com.stardust.entity.Category;

import java.util.List;

/**
 * 商品分类服务接口
 */
public interface CategoryService {

    /**
     * 查询所有分类
     */
    List<Category> getAllCategories();
}
