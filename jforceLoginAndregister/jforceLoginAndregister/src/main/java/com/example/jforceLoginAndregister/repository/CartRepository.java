package com.example.jforceLoginAndregister.repository;

import com.example.jforceLoginAndregister.entity.Cart;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CartRepository extends JpaRepository<Cart, Long> {
}
