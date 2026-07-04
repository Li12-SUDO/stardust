package com.stardust.service;

import com.stardust.dto.OrderRequest;
import com.stardust.entity.Order;

import java.util.List;

/**
 * 订单服务接口
 */
public interface OrderService {

    /**
     * 根据用户ID查询订单列表
     */
    List<Order> getOrdersByUserId(Long userId);

    /**
     * 创建订单
     */
    Order createOrder(OrderRequest request);

    /**
     * 更新订单状态
     */
    void updateStatus(Long id, String status);

    /**
     * 支付成功：更新订单状态为待收货并记录支付方式
     */
    void payOrder(Long id, String paymentMethod, Long addressId);

    /**
     * 查询订单详情（含订单项和收货地址）
     */
    Order getOrderDetail(Long id);

    /**
     * 删除订单（同时删除订单项）
     */
    void deleteOrder(Long id);
}
