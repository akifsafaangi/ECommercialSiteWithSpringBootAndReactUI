package com.commercial_site.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.commercial_site.Model.Cart;
import com.commercial_site.Model.CartItem;
import com.commercial_site.Model.User;
import com.commercial_site.Service.CartService;
import com.commercial_site.Service.AuthService;

@RestController
@RequestMapping("/cart")
public class CartController {
    @Autowired
    private CartService cartService;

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

    @GetMapping("/me")
    public Cart getCart() {
        User user = getAuthenticatedUser();
        return cartService.getCartByUserId(user.getId());
    }

    @PostMapping("/add")
    public Cart addToCart(@RequestParam Long productId, @RequestParam int quantity) {
        User user = getAuthenticatedUser();
        return cartService.addToCart(user.getId(), productId, quantity);
    }

    @DeleteMapping("/remove/{productId}")
    public void removeFromCart(@PathVariable Long productId) {
        User user = getAuthenticatedUser();
        cartService.removeFromCart(user.getId(), productId);
    }

    @PostMapping("/merge")
    public ResponseEntity<?> mergeLocalCart(@RequestBody List<CartItem> localItems) {
        User user = getAuthenticatedUser();

        for (CartItem item : localItems) {
            cartService.addToCart(user.getId(), item.getProduct().getId(), item.getQuantity());
        }

        return ResponseEntity.ok("LocalStorage sepeti API'ye aktarıldı.");
    }

}