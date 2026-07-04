package com.stardust.mapping;

import com.stardust.entity.OrderItem;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

/**
 * 订单项 Mapper
 */
@Mapper
public interface OrderItemMapper {

    /**
     * 批量新增订单项
     */
    int insertBatch(List<OrderItem> items);

    /**
     * 根据订单ID查询订单项
     */
    List<OrderItem> findByOrderId(Long orderId);

    /**
     * 根据多个订单ID批量查询订单项（用于消除订单列表的 N+1 查询）
     */
    List<OrderItem> findByOrderIds(List<Long> orderIds);

    /**
     * 根据订单ID删除订单项
     */
    int deleteByOrderId(Long orderId);
}
