package com.commercial_site.Repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.commercial_site.Model.User;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByUsername(String username);
}
