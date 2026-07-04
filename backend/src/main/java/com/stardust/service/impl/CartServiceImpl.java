package com.stardust.service.impl;

import com.stardust.dto.CartRequest;
import com.stardust.entity.CartItem;
import com.stardust.mapping.CartItemMapper;
import com.stardust.service.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * 购物车服务实现
 */
@Service
@RequiredArgsConstructor
public class CartServiceImpl implements CartService {

    private final CartItemMapper cartItemMapper;

    @Override
    public List<CartItem> getCartByUserId(Long userId) {
        return cartItemMapper.findByUserId(userId);
    }

    @Override
    public CartItem addToCart(CartRequest request) {
        CartItem item = new CartItem();
        item.setUserId(request.getUserId());
        item.setProductId(request.getProductId());
        item.setQuantity(request.getQuantity());
        // 新增购物车项默认选中
        item.setSelected(true);
        cartItemMapper.insert(item);
        return item;
    }

    @Override
    public CartItem updateCartItem(CartItem cartItem) {
        CartItem exist = cartItemMapper.findById(cartItem.getId());
        if (exist == null) {
            throw new RuntimeException("购物车项不存在");
        }
        // 只更新 quantity 和 selected，保留原有的 userId 和 productId
        exist.setQuantity(cartItem.getQuantity());
        exist.setSelected(cartItem.getSelected());
        cartItemMapper.update(exist);
        return cartItemMapper.findById(cartItem.getId());
    }

    @Override
    public void deleteCartItem(Long id) {
        cartItemMapper.deleteById(id);
    }

    @Override
    public void toggleSelect(Long id, Boolean selected) {
        cartItemMapper.updateSelected(id, selected);
    }
}
