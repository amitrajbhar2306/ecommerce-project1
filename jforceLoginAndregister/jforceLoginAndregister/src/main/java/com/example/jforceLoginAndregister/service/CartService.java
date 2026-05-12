package com.example.jforceLoginAndregister.service;

import com.example.jforceLoginAndregister.dto.CartResponse;
import com.example.jforceLoginAndregister.entity.Cart;
import com.example.jforceLoginAndregister.entity.Product;
import com.example.jforceLoginAndregister.repository.CartRepository;
import com.example.jforceLoginAndregister.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class CartService {

    private final CartRepository repository;
    private final ProductRepository productRepository;

    public CartService(CartRepository repository, ProductRepository productRepository) {
        this.repository = repository;
        this.productRepository = productRepository;
    }

    // Add to cart
    public Cart addToCart(Cart cart) {
        return repository.save(cart);
    }

    public List<CartResponse> getCartItems() {

        List<Cart> cartItems = repository.findAll();

        List<CartResponse> response = new ArrayList<>();

        for (Cart cart : cartItems) {

            Product product = productRepository
                    .findById(cart.getProductId())
                    .orElseThrow();

            CartResponse dto =
                    new CartResponse(
                            cart.getId(),
                            product.getName(),
                            product.getImageUrl(),
                            product.getPrice()
                    );

            response.add(dto);
        }

        return response;
    }

    public void removeCartItem(Long id) {

        repository.deleteById(id);
    }
}
