package com.stardust.controller;

import com.stardust.common.Result;
import com.stardust.dto.OrderRequest;
import com.stardust.entity.Order;
import com.stardust.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.List;

/**
 * 订单控制器
 */
@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;

    /**
     * 根据用户ID查询订单列表
     */
    @GetMapping("/{userId}")
    public Result<List<Order>> list(@PathVariable Long userId) {
        return Result.success(orderService.getOrdersByUserId(userId));
    }

    /**
     * 创建订单
     */
    @PostMapping
    public Result<Order> create(@RequestBody @Valid OrderRequest request) {
        return Result.success(orderService.createOrder(request));
    }

    /**
     * 更新订单状态（如支付成功改为待收货、确认收货改为待评价等）
     */
    @PutMapping("/{id}/status")
    public Result<Void> updateStatus(@PathVariable Long id, @RequestParam String status) {
        orderService.updateStatus(id, status);
        return Result.success(null);
    }

    /**
     * 支付成功：更新订单状态为待收货并记录支付方式和收货地址
     */
    @PutMapping("/{id}/pay")
    public Result<Void> pay(@PathVariable Long id,
                            @RequestParam String paymentMethod,
                            @RequestParam(required = false) Long addressId) {
        orderService.payOrder(id, paymentMethod, addressId);
        return Result.success(null);
    }

    /**
     * 查询订单详情（含订单项和收货地址）
     */
    @GetMapping("/detail/{id}")
    public Result<Order> detail(@PathVariable Long id) {
        return Result.success(orderService.getOrderDetail(id));
    }

    /**
     * 删除订单（同时删除订单项）
     */
    @DeleteMapping("/{id}")
    public Result<Void> delete(@PathVariable Long id) {
        orderService.deleteOrder(id);
        return Result.success(null);
    }
}
