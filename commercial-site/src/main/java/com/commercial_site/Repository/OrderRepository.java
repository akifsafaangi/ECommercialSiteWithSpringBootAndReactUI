package com.commercial_site.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.commercial_site.Model.Order;

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByUserId(Long userId);
}
