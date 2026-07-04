package com.stardust.mapping;

import com.stardust.entity.Address;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

/**
 * 收货地址 Mapper
 */
@Mapper
public interface AddressMapper {

    /**
     * 根据用户ID查询地址列表
     */
    List<Address> findByUserId(Long userId);

    /**
     * 新增地址
     */
    int insert(Address address);

    /**
     * 更新地址
     */
    int update(Address address);

    /**
     * 根据ID删除地址
     */
    int deleteById(Long id);

    /**
     * 根据ID查询地址
     */
    Address findById(Long id);
}
