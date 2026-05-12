package com.example.jforceLoginAndregister.controller;

import com.example.jforceLoginAndregister.dto.CartResponse;
import com.example.jforceLoginAndregister.entity.Cart;
import com.example.jforceLoginAndregister.service.CartService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin("http://localhost:5173")
public class CartController {

    private final CartService service;

    public CartController(CartService service) {
        this.service = service;
    }

    @PostMapping
    public Cart addToCart(@RequestBody Cart cart) {
        return service.addToCart(cart);
    }

    @GetMapping
    public List<CartResponse> getCartItems() {
        return service.getCartItems();
    }

    @DeleteMapping("/{id}")
    public String removeCartItem(
            @PathVariable Long id
    ) {

        service.removeCartItem(id);

        return "Item Removed";
    }
}
