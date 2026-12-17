package com.blogapp.backend.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import com.blogapp.backend.auth.entity.Admin;
import com.blogapp.backend.auth.repository.AdminRepository;

@Component
public class AdminDataInitializer implements CommandLineRunner {

    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.admin-seed.email}")
    private String email;

    @Value("${app.admin-seed.password}")
    private String password;

    public AdminDataInitializer(
        AdminRepository adminRepository,
        PasswordEncoder passwordEncoder
    ) {
        this.adminRepository = adminRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) throws Exception {

        if (adminRepository.findByEmailIgnoreCase(email).isPresent()) {
            System.out.println("Initial admin already exists.");
            return;
        }

        Admin admin = new Admin();

        admin.setEmail(email.trim().toLowerCase());
        admin.setPasswordHash(passwordEncoder.encode(password));

        adminRepository.save(admin);
        
        System.out.println("Initial admin created successfully.");
    }
    
}
