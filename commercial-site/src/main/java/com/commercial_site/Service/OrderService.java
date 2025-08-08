package com.commercial_site.Service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.commercial_site.Model.Order;
import com.commercial_site.Model.Cart;
import com.commercial_site.Model.CartItem;
import com.commercial_site.Repository.OrderRepository;
import com.commercial_site.Repository.CartRepository;

import java.util.ArrayList;
import java.util.List;

@Service
public class OrderService {
    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private CartRepository cartRepository;

    public boolean createOrder(Long userId) {
        Cart cart = cartRepository.findByUserId(userId);
        if (cart == null || cart.getItems().isEmpty()) {
            return false;
        }
        System.out.println("YYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYY");

        Order newOrder = new Order();
        System.out.println(
                "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX");

        newOrder.setUser(cart.getUser());
        List<CartItem> cartItems = new ArrayList<>(cart.getItems());
        newOrder.setItems(cartItems);
        orderRepository.save(newOrder);

        for (CartItem item : cart.getItems()) {
            item.setCart(null);
        }
        cart.getItems().clear();

        cartRepository.save(cart);

        return true;
    }

    public List<Order> getOrdersByUser(Long userId) {
        return orderRepository.findByUserId(userId);
    }
}
