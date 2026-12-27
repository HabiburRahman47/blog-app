package com.blogapp.backend.config;

import java.nio.file.Path;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer{
    private final Path uploadDirectory;

    public WebConfig(@Value("${app.upload.dir:uploads}") String updloadDir) {
        this.uploadDirectory = Path.of(updloadDir)
            .toAbsolutePath()
            .normalize();
    }

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        String resourceLocation = uploadDirectory
            .resolve("blogs")
            .toUri()
            .toString();

        if (!resourceLocation.endsWith("/")) {
            resourceLocation += "/";
        }

        registry.addResourceHandler("/uploads/blogs/**")
            .addResourceLocations(resourceLocation);
    }

}
