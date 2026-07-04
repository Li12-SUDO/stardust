package com.stardust.controller;

import com.stardust.common.Result;
import com.stardust.dto.AddressRequest;
import com.stardust.entity.Address;
import com.stardust.service.AddressService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.List;

/**
 * 收货地址控制器
 */
@RestController
@RequestMapping("/api/addresses")
@RequiredArgsConstructor
public class AddressController {

    private final AddressService addressService;

    /**
     * 根据用户ID查询地址列表
     */
    @GetMapping("/{userId}")
    public Result<List<Address>> list(@PathVariable Long userId) {
        return Result.success(addressService.getAddressesByUserId(userId));
    }

    /**
     * 新增地址
     */
    @PostMapping
    public Result<Address> add(@RequestBody @Valid AddressRequest request) {
        return Result.success(addressService.addAddress(request));
    }

    /**
     * 更新地址
     */
    @PutMapping("/{id}")
    public Result<Address> update(@PathVariable Long id, @RequestBody @Valid AddressRequest request) {
        return Result.success(addressService.updateAddress(id, request));
    }

    /**
     * 删除地址
     */
    @DeleteMapping("/{id}")
    public Result<Void> delete(@PathVariable Long id) {
        addressService.deleteAddress(id);
        return Result.success();
    }
}
