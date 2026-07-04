package com.stardust.mapping;

import com.stardust.entity.Review;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

/**
 * 评价 Mapper
 */
@Mapper
public interface ReviewMapper {

    /**
     * 新增评价
     */
    int insert(Review review);

    /**
     * 根据商品ID查询评价列表
     */
    List<Review> findByProductId(Long productId);

    /**
     * 根据订单ID查询评价列表
     */
    List<Review> findByOrderId(Long orderId);
}
