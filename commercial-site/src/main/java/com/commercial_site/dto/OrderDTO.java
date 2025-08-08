package com.commercial_site.dto;

import java.util.List;

import com.commercial_site.Model.CartItem;

import lombok.Data;

@Data
public class OrderDTO {
    private Long id;
    private List<CartItem> items;
    private String status;
}