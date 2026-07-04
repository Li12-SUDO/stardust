package com.stardust.service;

import com.stardust.dto.CartRequest;
import com.stardust.entity.CartItem;

import java.util.List;

/**
 * 购物车服务接口
 */
public interface CartService {

    /**
     * 根据用户ID查询购物车
     */
    List<CartItem> getCartByUserId(Long userId);

    /**
     * 添加商品到购物车
     */
    CartItem addToCart(CartRequest request);

    /**
     * 更新购物车项
     */
    CartItem updateCartItem(CartItem cartItem);

    /**
     * 删除购物车项
     */
    void deleteCartItem(Long id);

    /**
     * 切换购物车项选中状态
     */
    void toggleSelect(Long id, Boolean selected);
}
