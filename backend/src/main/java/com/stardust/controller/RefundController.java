package com.stardust.controller;

import com.stardust.common.Result;
import com.stardust.dto.RefundRequest;
import com.stardust.entity.Refund;
import com.stardust.service.RefundService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;

/**
 * 退货控制器
 */
@RestController
@RequestMapping("/api/refunds")
@RequiredArgsConstructor
public class RefundController {

    private final RefundService refundService;

    /**
     * 创建退货申请
     */
    @PostMapping
    public Result<Refund> create(@RequestBody @Valid RefundRequest request) {
        return Result.success(refundService.createRefund(request));
    }

    /**
     * 根据订单ID查询退货申请
     */
    @GetMapping("/order/{orderId}")
    public Result<Refund> getByOrderId(@PathVariable Long orderId) {
        return Result.success(refundService.getRefundByOrderId(orderId));
    }

    /**
     * 撤销退货申请
     */
    @PutMapping("/cancel/{orderId}")
    public Result<Void> cancel(@PathVariable Long orderId) {
        refundService.cancelRefund(orderId);
        return Result.success(null);
    }
}
