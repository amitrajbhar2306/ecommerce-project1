package com.example.jforceLoginAndregister.repository;

import com.example.jforceLoginAndregister.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;


@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
}
