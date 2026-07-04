package com.stardust.service;

import com.stardust.dto.AddressRequest;
import com.stardust.entity.Address;

import java.util.List;

/**
 * 收货地址服务接口
 */
public interface AddressService {

    /**
     * 根据用户ID查询地址列表
     */
    List<Address> getAddressesByUserId(Long userId);

    /**
     * 新增地址
     */
    Address addAddress(AddressRequest request);

    /**
     * 更新地址
     */
    Address updateAddress(Long id, AddressRequest request);

    /**
     * 删除地址
     */
    void deleteAddress(Long id);
}
