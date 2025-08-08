package com.commercial_site.Service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.commercial_site.Model.Category;
import com.commercial_site.Model.Product;
import com.commercial_site.Repository.CategoryRepository;
import com.commercial_site.Repository.ProductRepository;
import com.commercial_site.dto.ProductDTO;

@Service
public class ProductService {
    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    public List<ProductDTO> getAllProducts() {
        List<Product> products = productRepository.findAll();

        // Product -> ProductDTO dönüşümü
        return products.stream().map(product -> {
            ProductDTO dto = new ProductDTO();
            dto.setId(product.getId());
            dto.setName(product.getName());
            dto.setPrice(product.getPrice());
            dto.setCategoryName(product.getCategory().getName());
            return dto;
        }).collect(Collectors.toList());
    }

    public List<Product> getProductsByCategory(Long categoryId) {
        return productRepository.findByCategoryId(categoryId);
    }

    public List<Product> getProductsByPrice(Double minPrice, Double maxPrice) {
        return productRepository.findByPriceBetween(minPrice, maxPrice);
    }

    public Product addProduct(Product product) {
        String categoryName = product.getCategory().getName();

        Category category = categoryRepository.findByName(categoryName)
                .orElseThrow(() -> new RuntimeException("Category couldn't find: " + categoryName));

        product.setCategory(category);
        return productRepository.save(product);
    }
}
