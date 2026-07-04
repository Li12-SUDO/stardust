package com.stardust.controller;

import com.stardust.common.Result;
import com.stardust.dto.ReviewRequest;
import com.stardust.entity.Review;
import com.stardust.service.ReviewService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.List;

/**
 * 评价控制器
 */
@RestController
@RequestMapping("/api/reviews")
@RequiredArgsConstructor
public class ReviewController {

    private final ReviewService reviewService;

    /**
     * 创建评价（同步更新订单状态为已完成）
     */
    @PostMapping
    public Result<Review> create(@RequestBody @Valid ReviewRequest request) {
        return Result.success(reviewService.createReview(request));
    }

    /**
     * 根据商品ID查询评价列表
     */
    @GetMapping("/product/{productId}")
    public Result<List<Review>> listByProduct(@PathVariable Long productId) {
        return Result.success(reviewService.getReviewsByProductId(productId));
    }

    /**
     * 根据订单ID查询评价列表
     */
    @GetMapping("/order/{orderId}")
    public Result<List<Review>> listByOrder(@PathVariable Long orderId) {
        return Result.success(reviewService.getReviewsByOrderId(orderId));
    }
}
