package com.stardust.service;

import com.stardust.dto.RefundRequest;
import com.stardust.entity.Refund;

/**
 * 退货服务接口
 */
public interface RefundService {

    /**
     * 创建退货申请
     */
    Refund createRefund(RefundRequest request);

    /**
     * 根据订单ID查询退货申请
     */
    Refund getRefundByOrderId(Long orderId);

    /**
     * 撤销退货申请
     */
    void cancelRefund(Long orderId);
}
