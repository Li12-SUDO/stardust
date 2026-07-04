package com.stardust.mapping;

import com.stardust.entity.Refund;
import org.apache.ibatis.annotations.Mapper;

/**
 * 退货 Mapper
 */
@Mapper
public interface RefundMapper {

    /**
     * 新增退货申请
     */
    int insert(Refund refund);

    /**
     * 根据订单ID查询退货申请
     */
    Refund findByOrderId(Long orderId);

    /**
     * 更新退货状态
     */
    int updateStatus(@org.apache.ibatis.annotations.Param("id") Long id,
                     @org.apache.ibatis.annotations.Param("status") String status);
}
