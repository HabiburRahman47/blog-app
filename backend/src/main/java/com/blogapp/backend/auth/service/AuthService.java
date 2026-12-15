package com.blogapp.backend.auth.service;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import com.blogapp.backend.auth.dto.LoginRequest;

@Service
public class AuthService {
    
    private final AuthenticationManager authenticationManager;

    public AuthService(AuthenticationManager authenticationManager) {
        this.authenticationManager = authenticationManager;
    }

    public Authentication authenticate(LoginRequest request) {
        
        var authenticationToken = new UsernamePasswordAuthenticationToken(
            request.getEmail(), 
            request.getPassword()
        );

        return authenticationManager.authenticate(authenticationToken);
    }
    
}