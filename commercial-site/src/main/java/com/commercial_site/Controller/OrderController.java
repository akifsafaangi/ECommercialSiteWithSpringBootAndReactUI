package com.commercial_site.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import com.commercial_site.Model.Order;
import com.commercial_site.Model.User;
import com.commercial_site.Service.OrderService;
import com.commercial_site.dto.OrderDTO;
import com.commercial_site.Service.AuthService;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/orders")
public class OrderController {
    @Autowired
    private OrderService orderService;

    @Autowired
    private AuthService authService;

    private User getAuthenticatedUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !authentication.isAuthenticated()
                || "anonymousUser".equals(authentication.getPrincipal())) {
            throw new RuntimeException("Unauthorized");
        }
        System.out.println("Authenticated user: " + authentication);
        Object principal = authentication.getPrincipal();
        String username;
        if (principal instanceof UserDetails) {
            username = ((UserDetails) principal).getUsername();
        } else {
            username = principal.toString();
        }
        return authService.findByUsername(username);
    }

    @PostMapping("/create")
    public ResponseEntity<?> createOrder() {
        User user = getAuthenticatedUser();
        boolean orderCreated = orderService.createOrder(user.getId());

        if (orderCreated) {
            return ResponseEntity.ok("Sipariş başarıyla oluşturuldu!");
        } else {
            return ResponseEntity.status(500).body("Sipariş oluşturulamadı.");
        }
    }

    @GetMapping("/my-orders")
    public ResponseEntity<List<OrderDTO>> getOrders() {
        User user = getAuthenticatedUser();
        List<Order> orders = orderService.getOrdersByUser(user.getId());
        List<OrderDTO> orderResponseList = orders.stream()
                .map(order -> {
                    OrderDTO dto = new OrderDTO();
                    dto.setId(order.getId());
                    dto.setItems(order.getItems());
                    dto.setStatus(order.getStatus());
                    return dto;
                })
                .collect(Collectors.toList());

        return ResponseEntity.ok(orderResponseList);
    }
}
