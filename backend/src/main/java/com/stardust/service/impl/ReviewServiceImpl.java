package com.stardust.service.impl;

import com.stardust.dto.ReviewRequest;
import com.stardust.entity.Order;
import com.stardust.entity.OrderItem;
import com.stardust.entity.Review;
import com.stardust.mapping.OrderItemMapper;
import com.stardust.mapping.OrderMapper;
import com.stardust.mapping.ReviewMapper;
import com.stardust.service.ReviewService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

/**
 * 评价服务实现
 */
@Service
@RequiredArgsConstructor
public class ReviewServiceImpl implements ReviewService {

    private final ReviewMapper reviewMapper;
    private final OrderMapper orderMapper;
    private final OrderItemMapper orderItemMapper;

    @Override
    @Transactional
    public Review createReview(ReviewRequest request) {
        Review review = new Review();
        review.setOrderId(request.getOrderId());
        review.setUserId(request.getUserId());
        review.setRating(request.getRating());
        review.setContent(request.getContent());
        review.setAnonymous(request.getAnonymous() != null ? request.getAnonymous() : false);
        review.setCreatedAt(LocalDateTime.now());

        // 从订单项中获取商品ID
        List<OrderItem> items = orderItemMapper.findByOrderId(request.getOrderId());
        if (items != null && !items.isEmpty()) {
            review.setProductId(items.get(0).getProductId());
        }

        reviewMapper.insert(review);

        // 同步更新订单状态为已完成
        orderMapper.updateStatus(request.getOrderId(), "done");
        return review;
    }

    @Override
    public List<Review> getReviewsByProductId(Long productId) {
        return reviewMapper.findByProductId(productId);
    }

    @Override
    public List<Review> getReviewsByOrderId(Long orderId) {
        return reviewMapper.findByOrderId(orderId);
    }
}
