package com.blogapp.backend.category.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.blogapp.backend.category.dto.CategoryCreateRequest;
import com.blogapp.backend.category.dto.CategoryResponse;
import com.blogapp.backend.category.dto.CategoryUpdateRequest;
import com.blogapp.backend.category.service.CategoryService;

import jakarta.validation.Valid;

@RestController 
@RequestMapping("/api/v1")
public class CategoryController {

    public final CategoryService categoryService;

    public CategoryController(CategoryService categoryService) {
        this.categoryService = categoryService;
    }


    @GetMapping("/categories")
    public List<CategoryResponse> getAllCategories() {
        return categoryService.getAllCategories();
    }

    @GetMapping("/categories/{slug}")
    public CategoryResponse getCategoryBySlug(
        @PathVariable String slug
    ) {
        return categoryService.getCategoryBySlug(slug);
    }

    @PostMapping("/admin/categories")
    @ResponseStatus(HttpStatus.CREATED)
    public CategoryResponse createCategory(
        @Valid @RequestBody CategoryCreateRequest request
    ) {
        return categoryService.createCategory(request);
    }

    @PutMapping("/admin/categories/{id}")
    public CategoryResponse updateCategory(
        @PathVariable  Long id,
        @Valid @RequestBody CategoryUpdateRequest request
    ) {
        return categoryService.updateCategory(id, request) ;
    }

    @DeleteMapping("/admin/categories/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteCatgory(@PathVariable Long id) {
        categoryService.deleteCategory(id);
    }
    
}
