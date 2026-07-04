package com.stardust.mapping;

import com.stardust.entity.Product;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

/**
 * 商品 Mapper
 */
@Mapper
public interface ProductMapper {

    /**
     * 查询所有商品
     */
    List<Product> findAll();

    /**
     * 根据分类编码查询商品
     */
    List<Product> findByCategoryCode(String categoryCode);

    /**
     * 查询新品
     */
    List<Product> findNew();

    /**
     * 查询热销商品
     */
    List<Product> findHot();

    /**
     * 根据ID查询商品
     */
    Product findById(Long id);

    /**
     * 关键字搜索商品
     */
    List<Product> search(String keyword);
}
