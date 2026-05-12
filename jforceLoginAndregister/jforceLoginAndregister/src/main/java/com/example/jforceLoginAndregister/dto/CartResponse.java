package com.example.jforceLoginAndregister.dto;

import java.math.BigDecimal;

public class CartResponse {

    private Long id;
    private String productName;
    private String imageUrl;
    private BigDecimal price;

    public CartResponse() {
    }

    public CartResponse(Long id, String productName, String imageUrl, BigDecimal price) {
        this.id = id;
        this.productName = productName;
        this.imageUrl = imageUrl;
        this.price = price;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getProductName() {
        return productName;
    }

    public void setProductName(String productName) {
        this.productName = productName;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public BigDecimal getPrice() {
        return price;
    }

    public void setPrice(BigDecimal price) {
        this.price = price;
    }
}