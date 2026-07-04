package com.stardust.controller;

import com.stardust.common.Result;
import com.stardust.dto.ProductVO;
import com.stardust.entity.Category;
import com.stardust.service.CategoryService;
import com.stardust.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 商品控制器
 */
@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
public class ProductController {

    private final ProductService productService;
    private final CategoryService categoryService;

    /**
     * 商品列表查询，支持按分类、新品、热销、关键字筛选
     */
    @GetMapping
    public Result<List<ProductVO>> list(@RequestParam(required = false) String category,
                                        @RequestParam(required = false) Boolean isNew,
                                        @RequestParam(required = false) Boolean isHot,
                                        @RequestParam(required = false) String keyword) {
        List<ProductVO> result;
        if (keyword != null && !keyword.trim().isEmpty()) {
            result = productService.searchProducts(keyword);
        } else if (category != null && !category.trim().isEmpty()) {
            result = productService.getProductsByCategory(category);
        } else if (Boolean.TRUE.equals(isNew)) {
            result = productService.getNewProducts();
        } else if (Boolean.TRUE.equals(isHot)) {
            result = productService.getHotProducts();
        } else {
            result = productService.getAllProducts();
        }
        return Result.success(result);
    }

    /**
     * 根据ID查询商品详情
     */
    @GetMapping("/{id}")
    public Result<ProductVO> getById(@PathVariable Long id) {
        return Result.success(productService.getProductById(id));
    }

    /**
     * 查询所有分类
     */
    @GetMapping("/categories")
    public Result<List<Category>> categories() {
        return Result.success(categoryService.getAllCategories());
    }
}
