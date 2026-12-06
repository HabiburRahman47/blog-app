package com.blogapp.backend.blog.specifications;

import org.springframework.data.jpa.domain.Specification;

import com.blogapp.backend.blog.entity.Blog;

public class BlogSpecification {

    public static Specification<Blog> hasStatus(String status) {
        return (root, query, criteriaBuilder) ->
            criteriaBuilder.equal(root.get("status"), status);
    }

    public static Specification<Blog> hasSearchTerm(String search) {
        return (root, query, cb) -> {
            if (search == null || search.isBlank()) {
                return cb.conjunction();
            }

            String pattern = "%" + search.trim().toLowerCase() + "%";

            return cb.or(
                cb.like(
                    cb.lower(root.get("title")), 
                    pattern
                ),
                cb.like(
                    cb.lower(root.get("summary")),
                     pattern
                    )
            );

        };
    }
    

    public static Specification<Blog> hasCategorySlug(String categorySlug) {
        return (root, query, cb) -> {
            if (categorySlug == null || categorySlug.isBlank()) {
                return cb.conjunction();
            }


            return cb.equal(
                root.join("category").get("slug"), 
                categorySlug.trim()
            );
        };
    }
}
