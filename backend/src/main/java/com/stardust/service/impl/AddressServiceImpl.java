package com.stardust.service.impl;

import com.stardust.dto.AddressRequest;
import com.stardust.entity.Address;
import com.stardust.mapping.AddressMapper;
import com.stardust.service.AddressService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * 收货地址服务实现
 */
@Service
@RequiredArgsConstructor
public class AddressServiceImpl implements AddressService {

    private final AddressMapper addressMapper;

    @Override
    public List<Address> getAddressesByUserId(Long userId) {
        return addressMapper.findByUserId(userId);
    }

    @Override
    @Transactional
    public Address addAddress(AddressRequest request) {
        // 设为默认时，先取消其他默认地址
        if (request.getIsDefault() != null && request.getIsDefault()) {
            List<Address> existing = addressMapper.findByUserId(request.getUserId());
            for (Address a : existing) {
                if (a.getIsDefault() != null && a.getIsDefault()) {
                    a.setIsDefault(false);
                    addressMapper.update(a);
                }
            }
        }
        Address address = new Address();
        address.setUserId(request.getUserId());
        address.setName(request.getName());
        address.setPhone(request.getPhone());
        address.setDetail(request.getDetail());
        address.setIsDefault(request.getIsDefault() != null && request.getIsDefault());
        addressMapper.insert(address);
        return address;
    }

    @Override
    @Transactional
    public Address updateAddress(Long id, AddressRequest request) {
        Address exist = addressMapper.findById(id);
        if (exist == null) {
            throw new RuntimeException("地址不存在");
        }
        // 只更新非空字段，避免 null 覆盖
        if (request.getName() != null) {
            exist.setName(request.getName());
        }
        if (request.getPhone() != null) {
            exist.setPhone(request.getPhone());
        }
        if (request.getDetail() != null) {
            exist.setDetail(request.getDetail());
        }
        if (request.getIsDefault() != null) {
            // 设为默认时，先取消其他默认地址
            if (request.getIsDefault()) {
                List<Address> all = addressMapper.findByUserId(exist.getUserId());
                for (Address a : all) {
                    if (!a.getId().equals(id) && a.getIsDefault() != null && a.getIsDefault()) {
                        a.setIsDefault(false);
                        addressMapper.update(a);
                    }
                }
            }
            exist.setIsDefault(request.getIsDefault());
        }
        addressMapper.update(exist);
        return addressMapper.findById(id);
    }

    @Override
    public void deleteAddress(Long id) {
        addressMapper.deleteById(id);
    }
}
