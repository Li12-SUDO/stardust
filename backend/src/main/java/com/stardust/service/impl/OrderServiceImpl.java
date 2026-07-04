package com.stardust.service.impl;

import com.stardust.dto.OrderRequest;
import com.stardust.entity.Address;
import com.stardust.entity.Order;
import com.stardust.entity.OrderItem;
import com.stardust.entity.Product;
import com.stardust.entity.Refund;
import com.stardust.mapping.AddressMapper;
import com.stardust.mapping.OrderItemMapper;
import com.stardust.mapping.OrderMapper;
import com.stardust.mapping.ProductMapper;
import com.stardust.mapping.RefundMapper;
import com.stardust.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.stream.Collectors;

/**
 * 订单服务实现
 */
@Service
@RequiredArgsConstructor
public class OrderServiceImpl implements OrderService {

    private final OrderMapper orderMapper;
    private final OrderItemMapper orderItemMapper;
    private final ProductMapper productMapper;
    private final AddressMapper addressMapper;
    private final RefundMapper refundMapper;

    @Override
    public List<Order> getOrdersByUserId(Long userId) {
        List<Order> orders = orderMapper.findByUserId(userId);
        if (orders.isEmpty()) {
            return orders;
        }
        // 批量查询所有订单项，消除 N+1 查询
        List<Long> orderIds = orders.stream().map(Order::getId).collect(Collectors.toList());
        List<OrderItem> allItems = orderItemMapper.findByOrderIds(orderIds);
        Map<Long, List<OrderItem>> itemMap = allItems.stream()
                .collect(Collectors.groupingBy(OrderItem::getOrderId));
        for (Order order : orders) {
            order.setItems(itemMap.getOrDefault(order.getId(), Collections.emptyList()));
        }
        return orders;
    }

    @Override
    @Transactional
    public Order createOrder(OrderRequest request) {
        // 校验订单项非空
        if (request.getItems() == null || request.getItems().isEmpty()) {
            throw new RuntimeException("订单项不能为空");
        }

        // 构建订单主表
        Order order = new Order();
        order.setOrderNo(generateOrderNo());
        order.setUserId(request.getUserId());
        order.setAddressId(request.getAddressId());
        order.setStatus("pending");
        order.setTotalAmount(request.getTotal());
        order.setCreatedAt(LocalDateTime.now());
        orderMapper.insert(order);

        // 构建订单项，按商品ID快照商品信息
        List<OrderItem> orderItems = new ArrayList<>();
        for (OrderRequest.OrderItemRequest itemReq : request.getItems()) {
            Product product = productMapper.findById(itemReq.getProductId());
            if (product == null) {
                throw new RuntimeException("商品不存在: " + itemReq.getProductId());
            }
            OrderItem orderItem = new OrderItem();
            orderItem.setOrderId(order.getId());
            orderItem.setProductId(itemReq.getProductId());
            orderItem.setQuantity(itemReq.getQuantity());
            orderItem.setProductName(product.getName());
            orderItem.setPrice(product.getPrice());
            // 取第一张图作为订单项图片
            String images = product.getImages();
            if (images != null && !images.isEmpty()) {
                orderItem.setProductImage(images.split(",")[0]);
            }
            orderItems.add(orderItem);
        }
        if (!orderItems.isEmpty()) {
            orderItemMapper.insertBatch(orderItems);
        }
        order.setItems(orderItems);
        return order;
    }

    /**
     * 生成订单编号：时间戳 + UUID 片段
     */
    private String generateOrderNo() {
        return System.currentTimeMillis() + UUID.randomUUID().toString().replace("-", "").substring(0, 8);
    }

    @Override
    public void updateStatus(Long id, String status) {
        orderMapper.updateStatus(id, status);
    }

    @Override
    @Transactional
    public void payOrder(Long id, String paymentMethod, Long addressId) {
        if (paymentMethod != null) {
            orderMapper.updatePayment(id, paymentMethod);
        }
        if (addressId != null) {
            orderMapper.updateAddress(id, addressId);
        }
        orderMapper.updateStatus(id, "shipping");
    }

    @Override
    public Order getOrderDetail(Long id) {
        Order order = orderMapper.findById(id);
        if (order == null) {
            throw new RuntimeException("订单不存在");
        }
        List<OrderItem> items = orderItemMapper.findByOrderId(id);
        order.setItems(items);
        if (order.getAddressId() != null) {
            Address address = addressMapper.findById(order.getAddressId());
            order.setAddress(address);
        }
        Refund refund = refundMapper.findByOrderId(id);
        order.setRefund(refund);
        return order;
    }

    @Override
    @Transactional
    public void deleteOrder(Long id) {
        orderItemMapper.deleteByOrderId(id);
        orderMapper.deleteById(id);
    }
}
