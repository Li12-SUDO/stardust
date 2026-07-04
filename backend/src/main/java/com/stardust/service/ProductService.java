package com.stardust.service;

import com.stardust.dto.ProductVO;

import java.util.List;

/**
 * 商品服务接口
 */
public interface ProductService {

    /**
     * 查询所有商品
     */
    List<ProductVO> getAllProducts();

    /**
     * 根据分类编码查询商品
     */
    List<ProductVO> getProductsByCategory(String categoryCode);

    /**
     * 查询新品
     */
    List<ProductVO> getNewProducts();

    /**
     * 查询热销商品
     */
    List<ProductVO> getHotProducts();

    /**
     * 根据ID查询商品
     */
    ProductVO getProductById(Long id);

    /**
     * 关键字搜索商品
     */
    List<ProductVO> searchProducts(String keyword);
}
