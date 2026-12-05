package com.blogapp.backend.blog.dto;

import java.time.Instant;

public class BlogSummaryResponse {

    private Long id;
    private String title;
    private String slug;
    private String summary;
    private String featuredImagePath;
    private String categoryName;
    private String categorySlug;
    private Instant createdAt;

    public BlogSummaryResponse(
            Long id,
            String title,
            String slug,
            String summary,
            String featuredImagePath,
            String categoryName,
            String categorySlug,
            Instant createdAt
    ) {
        this.id = id;
        this.title = title;
        this.slug = slug;
        this.summary = summary;
        this.featuredImagePath = featuredImagePath;
        this.categoryName = categoryName;
        this.categorySlug = categorySlug;
        this.createdAt = createdAt;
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

    public String getFeaturedImagePath() {
        return featuredImagePath;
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

    // Generate getters for all fields.
    
}