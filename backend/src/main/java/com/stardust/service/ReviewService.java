package com.stardust.service;

import com.stardust.dto.ReviewRequest;
import com.stardust.entity.Review;

import java.util.List;

/**
 * 评价服务接口
 */
public interface ReviewService {

    /**
     * 创建评价（同步更新订单状态为已完成）
     */
    Review createReview(ReviewRequest request);

    /**
     * 根据商品ID查询评价列表
     */
    List<Review> getReviewsByProductId(Long productId);

    /**
     * 根据订单ID查询评价列表
     */
    List<Review> getReviewsByOrderId(Long orderId);
}
