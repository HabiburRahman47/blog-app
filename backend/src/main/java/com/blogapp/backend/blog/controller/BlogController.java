package com.blogapp.backend.blog.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.blogapp.backend.blog.dto.BlogCreateRequest;
import com.blogapp.backend.blog.dto.BlogDetailsResponse;
import com.blogapp.backend.blog.dto.BlogPageResponse;
import com.blogapp.backend.blog.dto.BlogUpdateRequest;
import com.blogapp.backend.blog.service.BlogService;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;

@RestController
@RequestMapping ("/api/v1")
public class BlogController {
    
    private final BlogService blogService;

    public BlogController(BlogService blogService) {
        this.blogService = blogService;
    }

    @GetMapping("/blogs")
    public ResponseEntity<BlogPageResponse> getBlogs(
        @RequestParam(defaultValue = "0") 
        @Min(0) int page,
        
        @RequestParam(defaultValue = "10") 
        @Min(1) @Max(10) int size,
        
        @RequestParam(required = false) String search,
        @RequestParam(required = false) String category
    ) {
        return ResponseEntity.ok(
            blogService.getBlogs(page, size, search, category)
        );
    }

    @GetMapping("/blogs/{slug}")
    public ResponseEntity<BlogDetailsResponse> getBlogBySlug(@PathVariable String slug) {
        return ResponseEntity.ok(blogService.getBlogBySlug(slug));
    }


    @PostMapping("/admin/blogs")
    public ResponseEntity<BlogDetailsResponse> createBlog(
        @Valid @RequestBody BlogCreateRequest request
    ) {
        return  ResponseEntity
            .status(HttpStatus.CREATED)
            .body(blogService.createBlog(request)
        );
    }

    @PutMapping("/admin/blogs/{id}")
    public ResponseEntity<BlogDetailsResponse> updateBlog(
        @PathVariable Long id, 
        @Valid @RequestBody BlogUpdateRequest request
    ) {
        return ResponseEntity.ok(blogService.updateBlog(id, request));
    }

    @DeleteMapping("/admin/blogs/{id}")
    public ResponseEntity<Void> deleteBlog(@PathVariable Long id) {
        blogService.deleteBlog(id);
        
        return ResponseEntity.noContent().build();
    }
}
