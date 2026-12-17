package com.blogapp.backend.auth.controller;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.logout.SecurityContextLogoutHandler;
import org.springframework.security.web.context.SecurityContextRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.blogapp.backend.auth.dto.LoginRequest;
import com.blogapp.backend.auth.service.AuthService;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {
    
    private final AuthService authService;
    private final SecurityContextRepository securityContextRepository;

    public AuthController(
        AuthService authService,
        SecurityContextRepository securityContextRepository
    ) {
        this.authService = authService;
        this.securityContextRepository = securityContextRepository;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(
        @RequestBody LoginRequest request,
        HttpServletRequest servletRequest,
        HttpServletResponse servletResponse
    ) {
        System.out.println("login:" + request + "servletrequest: " + servletRequest);
        Authentication authentication = authService.authenticate(request);

        SecurityContext context = SecurityContextHolder.createEmptyContext();
        context.setAuthentication(authentication);
        
        SecurityContextHolder.setContext(context);

        securityContextRepository.saveContext(
            context, 
            servletRequest, 
            servletResponse
        );

        System.out.println("Authentication successful for user: " + authentication.getName());
        return ResponseEntity.ok(
            Map.of("email", authentication.getName())
        );
    }

    @GetMapping("/me")
    public ResponseEntity<?> getCurrentAdmin(
        Authentication authentication
    ) {
        System.out.println("authentication: " + authentication.getName());
        return ResponseEntity.ok(
            Map.of("email", authentication.getName())
        );
    }

    @PostMapping("/logout")
    public ResponseEntity<Void> logout(
        HttpServletRequest request,
        HttpServletResponse response,
        Authentication authentication
    ) {
        SecurityContextLogoutHandler logoutHandler = new SecurityContextLogoutHandler();
        logoutHandler.logout(request, response, authentication);

        return ResponseEntity.noContent().build();
    }
}
