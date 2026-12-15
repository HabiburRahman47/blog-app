package com.blogapp.backend.auth.service;

import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.blogapp.backend.auth.entity.Admin;
import com.blogapp.backend.auth.repository.AdminRepository;
import com.blogapp.backend.exception.ResourceNotFoundException;

@Service
public class AdminUserDetailsService implements UserDetailsService{
    
    private final AdminRepository adminRepository;

    public AdminUserDetailsService(AdminRepository adminRepository) {
        this.adminRepository = adminRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        Admin admin = adminRepository.findByEmailIgnoreCase(email)
            .orElseThrow(() -> new ResourceNotFoundException(
                "Administrator not found with email: " + email
            ));

        return User.builder()
            .username(admin.getEmail())
            .password(admin.getPasswordHash())
            .roles("ADMIN")
            .build();
    }


}
