package com.stardust.mapping;

import com.stardust.entity.Order;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

/**
 * 订单 Mapper
 */
@Mapper
public interface OrderMapper {

    /**
     * 根据用户ID查询订单
     */
    List<Order> findByUserId(Long userId);

    /**
     * 新增订单
     */
    int insert(Order order);

    /**
     * 根据ID查询订单
     */
    Order findById(Long id);

    /**
     * 更新订单状态
     */
    int updateStatus(@org.apache.ibatis.annotations.Param("id") Long id,
                     @org.apache.ibatis.annotations.Param("status") String status);

    /**
     * 更新支付方式（支付成功时调用）
     */
    int updatePayment(@org.apache.ibatis.annotations.Param("id") Long id,
                      @org.apache.ibatis.annotations.Param("paymentMethod") String paymentMethod);

    /**
     * 更新订单收货地址
     */
    int updateAddress(@org.apache.ibatis.annotations.Param("id") Long id,
                      @org.apache.ibatis.annotations.Param("addressId") Long addressId);

    /**
     * 根据ID删除订单
     */
    int deleteById(Long id);
}
