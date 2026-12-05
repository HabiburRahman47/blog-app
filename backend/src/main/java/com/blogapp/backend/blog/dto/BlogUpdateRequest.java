package com.blogapp.backend.blog.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class BlogUpdateRequest {

    @NotBlank(message = "Title is required")
    @Size(max = 255, message = "Title cannot exceed 255 characters")
    private String title;

    @Size(max = 500, message = "Summary cannot exceed 500 characters")
    private String summary;

    @NotBlank(message = "Content is required")
    @Size(max = 100000, message = "Content cannot exceed 100000 characters")
    private String content;

    private Long categoryId;

    private boolean removeFeaturedImage = false;

    public BlogUpdateRequest() {
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getSummary() {
        return summary;
    }

    public void setSummary(String summary) {
        this.summary = summary;
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public Long getCategoryId() {
        return categoryId;
    }

    public void setCategoryId(Long categoryId) {
        this.categoryId = categoryId;
    }

    public boolean isRemoveFeaturedImage() {
        return removeFeaturedImage;
    }

    public void setRemoveFeaturedImage(boolean removeFeaturedImage) {
        this.removeFeaturedImage = removeFeaturedImage;
    }
}