package com.blogapp.backend.auth.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.blogapp.backend.auth.entity.Admin;

public interface AdminRepository extends JpaRepository<Admin, Long>  {
    Optional<Admin> findByEmailIgnoreCase(String email);
}
