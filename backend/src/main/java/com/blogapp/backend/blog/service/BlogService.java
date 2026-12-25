package com.blogapp.backend.blog.service;

import java.util.List;
import java.util.Objects;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;
import org.springframework.web.multipart.MultipartFile;

import com.blogapp.backend.blog.dto.BlogCreateRequest;
import com.blogapp.backend.blog.dto.BlogDetailsResponse;
import com.blogapp.backend.blog.dto.BlogPageResponse;
import com.blogapp.backend.blog.dto.BlogSummaryResponse;
import com.blogapp.backend.blog.dto.BlogUpdateRequest;
import com.blogapp.backend.blog.entity.Blog;
import com.blogapp.backend.blog.repository.BlogRepository;
import com.blogapp.backend.blog.specifications.BlogSpecification;
import com.blogapp.backend.category.entity.Category;
import com.blogapp.backend.category.repository.CategoryRepository;
import com.blogapp.backend.exception.DuplicateResourceException;
import com.blogapp.backend.exception.ResourceNotFoundException;
import com.blogapp.backend.image.service.ImageService;
import com.blogapp.backend.utils.SlugGenerator;

@Service  
public class BlogService {

    private final BlogRepository blogRepository;
    private final CategoryRepository categoryRepository;
    private final ImageService imageService;

    public BlogService(
        BlogRepository blogRepository,
        CategoryRepository categoryRepository,
        ImageService imageService
    ) {
        this.blogRepository = blogRepository;
        this.categoryRepository = categoryRepository;
        this.imageService = imageService;
    }

    @Transactional(readOnly = true) 
    public BlogPageResponse getBlogs(
        int page,
        int size,
        String search,
        String category
    ) {
        Pageable pageable = PageRequest.of(
            page, 
            size,
            Sort.by("createdAt").descending()
        );

        Specification<Blog> specification = Specification
            .where(BlogSpecification.hasStatus("PUBLISHED"))
            .and(BlogSpecification.hasSearchTerm(search))
            .and(BlogSpecification.hasCategorySlug(category));

        Page<Blog> blogPage = blogRepository.findAll(
            specification, 
            pageable
        );

        List<BlogSummaryResponse> content = blogPage.getContent()
            .stream()
            .map(this::mapToSummaryResponse)
            .toList();

        return new BlogPageResponse(
            content, 
            blogPage.getNumber(), 
            blogPage.getSize(), 
            blogPage.getTotalElements(), 
            blogPage.getTotalPages(), 
            blogPage.isFirst(),
            blogPage.isLast()
        );


    }


    public BlogPageResponse getAdminBlogs(
        int page,
        int size,
        String search,
        String status
    ) {
        Pageable pageable = PageRequest.of(
            page, 
            size,
            Sort.by("createdAt").descending()
        );

        Specification<Blog> specification = Specification
            .where(BlogSpecification.hasSearchTerm(search));

        if (status != null && !status.isBlank()) {
            specification = specification.and(
                BlogSpecification.hasStatus(status.trim().toUpperCase())
            );
        }

        Page<Blog> blogPage = blogRepository.findAll(
            specification,
            pageable
        );

        List<BlogSummaryResponse> content = blogPage.getContent()
            .stream()
            .map(this::mapToSummaryResponse)
            .toList();

        return new BlogPageResponse(
            content, 
            blogPage.getNumber(), 
            blogPage.getSize(), 
            blogPage.getTotalElements(), 
            blogPage.getTotalPages(), 
            blogPage.isFirst(), 
            blogPage.isLast()
        );


    }


    @Transactional(readOnly = true)
    public BlogDetailsResponse getBlogBySlug(String slug) {
        Blog blog = blogRepository.findBySlug(slug)
            .orElseThrow(() -> new ResourceNotFoundException("Blog not found"));
        
        return mapToDetailsResponse(blog);
    }

    @Transactional(readOnly = true)
    public BlogDetailsResponse getBlogById(Long id) {
        Blog blog = blogRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Blog not found"));
        return mapToDetailsResponse(blog);
    }
    
    @Transactional 
    public BlogDetailsResponse createBlog(
        BlogCreateRequest request,
        MultipartFile image
    ) {
        // 1. Normalize and validate title
        String title = request.getTitle().trim();

        if (blogRepository.existsByTitleIgnoreCase(title)) {
            throw new DuplicateResourceException(
                "Blog title already exists"
            );
        }

        // 2. Generate unique slug
        String slug = generateUniqueSlug(title);

        String content = request.getContent().trim();
        String summary = request.getSummary();

        // 3. Prepare content and summary
        if (summary == null || summary.isBlank()) {
            summary = generateSummary(content);
        } else{
            summary = summary.trim();
        }

        // 4. Find category if provided
        Category category = null;

        if (request.getCategoryId() != null) {
            category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException(
                    "Category not found with ID: " + request.getCategoryId()
                ));
        }

        // 5. Save featured Image
        String featuredImagePath = null;

        if (image != null && !image.isEmpty()) {
            featuredImagePath = imageService.saveImage(image);

            String savedImagePath = featuredImagePath;

            // Delete uploaded image if the database traction rolls back
            TransactionSynchronizationManager.registerSynchronization(
                new TransactionSynchronization() {
                    @Override
                    public void afterCompletion(int status) {
                        if (status != TransactionSynchronization.STATUS_COMMITTED) {
                            imageService.deleteImage(savedImagePath);
                        }
                    }
                }
            );
        }

        Blog blog = new Blog();

        blog.setTitle(title);
        blog.setSlug(slug);
        blog.setContent(content);
        blog.setFeaturedImagePath(featuredImagePath);
        blog.setSummary(summary);
        blog.setCategory(category);
        blog.setStatus("PUBLISHED");
        
        Blog saveBlog = blogRepository.save(blog);
        Category saveCategory = saveBlog.getCategory();

        return new BlogDetailsResponse(
            saveBlog.getId(),
            saveBlog.getTitle(),
            saveBlog.getSlug(),
            saveBlog.getSummary(),
            saveBlog.getContent(),
            saveBlog.getFeaturedImagePath(),
            saveCategory != null ? saveCategory.getId() : null,
            saveCategory != null ? saveCategory.getName() : null,
            saveCategory != null ? saveCategory.getSlug() : null,
            saveBlog.getCreatedAt(),
            saveBlog.getUpdatedAt()
        );

    }


    @Transactional 
    public BlogDetailsResponse updateBlog(
        Long id,
        BlogUpdateRequest request,
        MultipartFile image
    ) {

        // Request validation
        if (image != null && !image.isEmpty()
            && request.isRemoveFeaturedImage()) {
            throw new IllegalArgumentException(
                "Can't upload and remove featured image in the same request"
            );
        }

        // Find existing blog
        Blog blog = blogRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException(
                "Blog not found with ID: " + id
            ));
        
        // Extract and validate blog title
        String title = request.getTitle().trim();
        
        if (blogRepository.existsByTitleIgnoreCaseAndIdNot(title, id)) {
            throw new DuplicateResourceException(
                "Blog title already exists"
            );
        }

        // Find category id
        Category category = null;

        if (request.getCategoryId() != null) {
            category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException(
                    "Category not found with ID: " + request.getCategoryId()
                ));
        }

        // Normalize content and summary
        String content = request.getContent().trim();
        String summary = request.getSummary();

        if (summary == null || summary.isBlank()) {
            summary = generateSummary(content);
        } else {
            summary = summary.trim();
        }

        // image handling
        String oldImagePath = blog.getFeaturedImagePath();
        String newImagePath = oldImagePath;

        if (image != null && !image.isEmpty()) {
            // Upload replacement image
            newImagePath = imageService.saveImage(image);
            String uploadedImagePath = newImagePath;
            TransactionSynchronizationManager.registerSynchronization(
                new TransactionSynchronization() {
                    @Override
                    public void afterCompletion(int status) {
                        if (status != TransactionSynchronization.STATUS_COMMITTED) {
                            imageService.deleteImage(uploadedImagePath);
                        }
                    }
                }
            );
        } else if (request.isRemoveFeaturedImage()) {
            // Remove existing image
            newImagePath = null;
        }

        // Replace Old image
        boolean imageChanged = !Objects.equals(oldImagePath, newImagePath);
        if (imageChanged && oldImagePath != null) {
            TransactionSynchronizationManager.registerSynchronization(
                new TransactionSynchronization() {
                    @Override
                    public void afterCommit() {
                        imageService.deleteImage(oldImagePath);
                    }
                }
            );
        }

        // Update Entity
        blog.setTitle(title);
        blog.setContent(content);
        blog.setFeaturedImagePath(newImagePath);
        blog.setSummary(summary);
        blog.setCategory(category);

        Blog updatedBlog = blogRepository.save(blog);


        return mapToDetailsResponse(updatedBlog);
    }

    @Transactional 
    public void deleteBlog(Long id) {

        Blog blog = blogRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException(
                "Blog not found with ID: " + id
            ));

        String imagePath = blog.getFeaturedImagePath();

        blogRepository.deleteById(id);

        if (imagePath != null) {
            TransactionSynchronizationManager.registerSynchronization(
                new TransactionSynchronization() {
                    @Override
                    public void afterCommit() {
                        imageService.deleteImage(imagePath);
                    }
                }
            );
        }
    }


    private String generateSummary(String content) {

        final int MAX_LENGTH = 200;

        if (content.length() <= MAX_LENGTH) {
            return content;
        }

        int endIndex = content.lastIndexOf(' ', MAX_LENGTH);

        if (endIndex <= 0) {
            endIndex = MAX_LENGTH;
        }

        return content.substring(0, endIndex).trim();
    }


    private String generateUniqueSlug(String title) {

        String baseSlug = SlugGenerator.generate(title);
        String slug = baseSlug;

        int counter = 2;

        while (blogRepository.existsBySlug(slug)) {
            slug = baseSlug + "-" + counter;
            counter++;
        }

        return slug;
    }

    private BlogDetailsResponse mapToDetailsResponse(Blog blog) {
        Category category = blog.getCategory();

        return new BlogDetailsResponse(
            blog.getId(),
            blog.getTitle(),
            blog.getSlug(),
            blog.getSummary(),
            blog.getContent(),
            blog.getFeaturedImagePath(),
            category != null ? category.getId() : null,
            category != null ? category.getName() : null,
            category != null ? category.getSlug() : null,
            blog.getCreatedAt(),
            blog.getUpdatedAt()
        );
            
    }

    private BlogSummaryResponse mapToSummaryResponse(Blog blog) {
        Category category = blog.getCategory();
        return new BlogSummaryResponse(
            blog.getId(),
            blog.getTitle(),
            blog.getSlug(),
            blog.getSummary(),
            blog.getFeaturedImagePath(),
            category != null ? category.getName() : null,
            category != null ? category.getSlug() : null,
            blog.getCreatedAt()
        );
    }


}
