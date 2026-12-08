package com.blogapp.backend.category.service;

import com.blogapp.backend.category.dto.CategoryCreateRequest;
import com.blogapp.backend.category.dto.CategoryResponse;
import com.blogapp.backend.category.dto.CategoryUpdateRequest;
import com.blogapp.backend.category.entity.Category;
import com.blogapp.backend.category.repository.CategoryRepository;
import com.blogapp.backend.exception.DuplicateResourceException;
import com.blogapp.backend.exception.ResourceNotFoundException;
import com.blogapp.backend.utils.SlugGenerator;

import java.util.List;

import org.springframework.stereotype.Service;

@Service 
public class CategoryService {

    private final CategoryRepository categoryRepository;

    public CategoryService(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    public CategoryResponse createCategory(CategoryCreateRequest request) {
        
        String name = request.getName().trim();

        if (categoryRepository.existsByNameIgnoreCase(name)) {
            throw new DuplicateResourceException(
                "Category name already exists"
            );
        }

        String slug = generateUniqueSlug(name);

        Category category = new Category();
        category.setName(name);
        category.setSlug(slug);
        
        Category savedCategory = categoryRepository.save(category);

        return new CategoryResponse(
            savedCategory.getId(),
            savedCategory.getName(),
            savedCategory.getSlug(),
            savedCategory.getCreatedAt(),
            savedCategory.getUpdatedAt()
        );
    }

    public List<CategoryResponse> getAllCategories() {

        return categoryRepository.findAll()
            .stream()
            .map(category -> new CategoryResponse(
                category.getId(),
                category.getName(),
                category.getSlug(),
                category.getCreatedAt(),
                category.getUpdatedAt()
            ))
            .toList();
    }

    public CategoryResponse getCategoryBySlug(String slug) {
        Category category = categoryRepository.findBySlug(slug)
                    .orElseThrow(() -> new ResourceNotFoundException(
                        "Category not found"
                    ));

        return new CategoryResponse(
            category.getId(),
            category.getName(),
            category.getSlug(),
            category.getCreatedAt(),
            category.getUpdatedAt()
        );
    }

    public CategoryResponse updateCategory(
        Long id,
        CategoryUpdateRequest request
    ) {
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                    "Category not found"
                ));

        String name = request.getName().trim();

        if (!category.getName().equalsIgnoreCase(name) 
            && categoryRepository.existsByNameIgnoreCase(name)) {
                throw new DuplicateResourceException(
                    "Category name already exists"
                );
        }

        category.setName(name);
        Category updateCategory = categoryRepository.save(category);

        return new CategoryResponse(
            updateCategory.getId(),
            updateCategory.getName(),
            updateCategory.getSlug(),
            updateCategory.getCreatedAt(),
            updateCategory.getUpdatedAt()
        );
    }

    public void deleteCategory(Long id) {
        if (!categoryRepository.existsById(id)) {
            throw new ResourceNotFoundException(
                "Category not found"
            );
        }
        categoryRepository.deleteById(id);
    }


    
    public String generateUniqueSlug(String name) {
        String baseSlug = SlugGenerator.generate(name);

        String slug = baseSlug;
        int counter = 2;

        while (categoryRepository.existsBySlug(slug)) {
            slug = baseSlug + "-" + counter;
            counter++;
        }
        return slug;
    }    
    
}
