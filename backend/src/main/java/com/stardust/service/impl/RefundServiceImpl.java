package com.stardust.service.impl;

import com.stardust.dto.RefundRequest;
import com.stardust.entity.Refund;
import com.stardust.mapping.OrderMapper;
import com.stardust.mapping.RefundMapper;
import com.stardust.service.RefundService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

/**
 * 退货服务实现
 */
@Service
@RequiredArgsConstructor
public class RefundServiceImpl implements RefundService {

    private final RefundMapper refundMapper;
    private final OrderMapper orderMapper;

    @Override
    @Transactional
    public Refund createRefund(RefundRequest request) {
        Refund refund = new Refund();
        refund.setOrderId(request.getOrderId());
        refund.setUserId(request.getUserId());
        refund.setReason(request.getReason());
        refund.setDescription(request.getDescription());
        refund.setStatus("processing");
        refund.setCreatedAt(LocalDateTime.now());
        refundMapper.insert(refund);

        orderMapper.updateStatus(request.getOrderId(), "after-sale");
        return refund;
    }

    @Override
    public Refund getRefundByOrderId(Long orderId) {
        return refundMapper.findByOrderId(orderId);
    }

    @Override
    @Transactional
    public void cancelRefund(Long orderId) {
        Refund refund = refundMapper.findByOrderId(orderId);
        if (refund == null) {
            throw new RuntimeException("无退货申请可撤销");
        }
        refundMapper.updateStatus(refund.getId(), "cancelled");
        orderMapper.updateStatus(orderId, "done");
    }
}
