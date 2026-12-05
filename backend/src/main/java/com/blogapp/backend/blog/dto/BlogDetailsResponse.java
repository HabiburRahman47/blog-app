package com.blogapp.backend.blog.dto;

import java.time.Instant;

public class BlogDetailsResponse {

    private Long id;
    private String title;
    private String slug;
    private String summary;
    private String content;
    private String featuredImagePath;

    private Long categoryId;
    private String categoryName;
    private String categorySlug;

    private Instant createdAt;
    private Instant updatedAt;

    public BlogDetailsResponse(
            Long id,
            String title,
            String slug,
            String summary,
            String content,
            String featuredImagePath,
            Long categoryId,
            String categoryName,
            String categorySlug,
            Instant createdAt,
            Instant updatedAt
    ) {
        this.id = id;
        this.title = title;
        this.slug = slug;
        this.summary = summary;
        this.content = content;
        this.featuredImagePath = featuredImagePath;
        this.categoryId = categoryId;
        this.categoryName = categoryName;
        this.categorySlug = categorySlug;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    public Long getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public String getSlug() {
        return slug;
    }

    public String getSummary() {
        return summary;
    }

    public String getContent() {
        return content;
    }

    public String getFeaturedImagePath() {
        return featuredImagePath;
    }

    public Long getCategoryId() {
        return categoryId;
    }

    public String getCategoryName() {
        return categoryName;
    }

    public String getCategorySlug() {
        return categorySlug;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public Instant getUpdatedAt() {
        return updatedAt;
    }

    // Generate getters for all fields.
    
}