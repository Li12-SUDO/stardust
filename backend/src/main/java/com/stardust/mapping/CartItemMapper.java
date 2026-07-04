package com.stardust.mapping;

import com.stardust.entity.CartItem;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

/**
 * 购物车 Mapper
 */
@Mapper
public interface CartItemMapper {

    /**
     * 根据用户ID查询购物车
     */
    List<CartItem> findByUserId(Long userId);

    /**
     * 新增购物车项
     */
    int insert(CartItem item);

    /**
     * 更新购物车项
     */
    int update(CartItem item);

    /**
     * 根据ID删除购物车项
     */
    int deleteById(Long id);

    /**
     * 根据ID查询购物车项
     */
    CartItem findById(Long id);

    /**
     * 更新购物车项选中状态
     */
    int updateSelected(@Param("id") Long id, @Param("selected") Boolean selected);
}
