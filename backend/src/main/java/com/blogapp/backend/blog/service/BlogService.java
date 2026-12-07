package com.blogapp.backend.blog.service;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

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
import com.blogapp.backend.utils.SlugGenerator;

@Service  
public class BlogService {

    private final BlogRepository blogRepository;
    private final CategoryRepository categoryRepository;

    public BlogService(
        BlogRepository blogRepository,
        CategoryRepository categoryRepository
    ) {
        this.blogRepository = blogRepository;
        this.categoryRepository = categoryRepository;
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

    @Transactional(readOnly = true)
    public BlogDetailsResponse getBlogBySlug(String slug) {
        Blog blog = blogRepository.findBySlug(slug)
            .orElseThrow(() -> new ResourceNotFoundException("Blog not found"));
        
        return mapToDetailsResponse(blog);
    }
    
    @Transactional 
    public BlogDetailsResponse createBlog(BlogCreateRequest request) {
        String title = request.getTitle().trim();

        if (blogRepository.existsByTitleIgnoreCase(title)) {
            throw new DuplicateResourceException(
                "Blog title already exists"
            );
        }

        String slug = generateUniqueSlug(title);

        String content = request.getContent().trim();
        String summary = request.getSummary();

        if (summary == null || summary.isBlank()) {
            summary = generateSummary(content);
        } else{
            summary = summary.trim();
        }

        Category category = null;

        if (request.getCategoryId() != null) {
            category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException(
                    "Category not found with ID: " + request.getCategoryId()
                ));
        }

        Blog blog = new Blog();

        blog.setTitle(title);
        blog.setSlug(slug);
        blog.setContent(request.getContent().trim());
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
    public BlogDetailsResponse updateBlog(Long id, BlogUpdateRequest request) {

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

        // Update Entity
        blog.setTitle(title);
        blog.setContent(content);
        blog.setSummary(summary);
        blog.setCategory(category);

        Blog updatedBlog = blogRepository.save(blog);


        return mapToDetailsResponse(updatedBlog);
    }

    @Transactional 
    public void deleteBlog(Long id) {
        if (!blogRepository.existsById(id)) {
            throw new ResourceNotFoundException(
                "Blog not found with ID: " + id
            );
        }

         blogRepository.deleteById(id);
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
