package com.stardust.service.impl;

import com.stardust.dto.ProductVO;
import com.stardust.entity.Product;
import com.stardust.mapping.ProductMapper;
import com.stardust.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

/**
 * 商品服务实现
 */
@Service
@RequiredArgsConstructor
public class ProductServiceImpl implements ProductService {

    private final ProductMapper productMapper;

    @Override
    public List<ProductVO> getAllProducts() {
        return productMapper.findAll().stream()
                .map(this::toVO)
                .collect(Collectors.toList());
    }

    @Override
    public List<ProductVO> getProductsByCategory(String categoryCode) {
        return productMapper.findByCategoryCode(categoryCode).stream()
                .map(this::toVO)
                .collect(Collectors.toList());
    }

    @Override
    public List<ProductVO> getNewProducts() {
        return productMapper.findNew().stream()
                .map(this::toVO)
                .collect(Collectors.toList());
    }

    @Override
    public List<ProductVO> getHotProducts() {
        return productMapper.findHot().stream()
                .map(this::toVO)
                .collect(Collectors.toList());
    }

    @Override
    public ProductVO getProductById(Long id) {
        Product product = productMapper.findById(id);
        if (product == null) {
            throw new RuntimeException("商品不存在");
        }
        return toVO(product);
    }

    @Override
    public List<ProductVO> searchProducts(String keyword) {
        return productMapper.search(keyword).stream()
                .map(this::toVO)
                .collect(Collectors.toList());
    }

    /**
     * 将商品实体转换为视图对象，images 与 tags 字段拆分为列表
     */
    private ProductVO toVO(Product product) {
        ProductVO vo = new ProductVO();
        vo.setId(product.getId());
        vo.setName(product.getName());
        vo.setBrand(product.getBrand());
        vo.setPrice(product.getPrice());
        vo.setOriginalPrice(product.getOriginalPrice());
        vo.setImages(ProductVO.split(product.getImages()));
        vo.setCategoryId(product.getCategoryId());
        vo.setShipping(product.getShipping());
        vo.setStock(product.getStock());
        vo.setDescription(product.getDescription());
        vo.setTags(ProductVO.split(product.getTags()));
        vo.setIsHot(product.getIsHot());
        vo.setIsNew(product.getIsNew());
        return vo;
    }
}
