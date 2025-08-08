package com.commercial_site.Repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.commercial_site.Model.Category;

public interface CategoryRepository extends JpaRepository<Category, Long> {
    Optional<Category> findByName(String name);
}
