package com.stardust.controller;

import com.stardust.common.Result;
import com.stardust.dto.CartRequest;
import com.stardust.entity.CartItem;
import com.stardust.service.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.List;

/**
 * 购物车控制器
 */
@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;

    /**
     * 根据用户ID查询购物车
     */
    @GetMapping("/{userId}")
    public Result<List<CartItem>> list(@PathVariable Long userId) {
        return Result.success(cartService.getCartByUserId(userId));
    }

    /**
     * 添加商品到购物车
     */
    @PostMapping
    public Result<CartItem> add(@RequestBody @Valid CartRequest request) {
        return Result.success(cartService.addToCart(request));
    }

    /**
     * 更新购物车项
     */
    @PutMapping("/{id}")
    public Result<CartItem> update(@PathVariable Long id, @RequestBody CartItem cartItem) {
        cartItem.setId(id);
        return Result.success(cartService.updateCartItem(cartItem));
    }

    /**
     * 删除购物车项
     */
    @DeleteMapping("/{id}")
    public Result<Void> delete(@PathVariable Long id) {
        cartService.deleteCartItem(id);
        return Result.success();
    }

    /**
     * 切换购物车项选中状态
     */
    @PutMapping("/{id}/select")
    public Result<Void> toggleSelect(@PathVariable Long id,
                                     @RequestParam(required = false, defaultValue = "true") Boolean selected) {
        cartService.toggleSelect(id, selected);
        return Result.success();
    }
}
