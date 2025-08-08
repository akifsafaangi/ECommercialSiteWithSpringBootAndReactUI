package com.commercial_site.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.commercial_site.Model.Cart;

public interface CartRepository extends JpaRepository<Cart, Long> {
    Cart findByUserId(Long userId);
}
