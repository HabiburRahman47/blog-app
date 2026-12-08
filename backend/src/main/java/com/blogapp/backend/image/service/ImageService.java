package com.blogapp.backend.image.service;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Iterator;
import java.util.UUID;

import javax.imageio.ImageIO;
import javax.imageio.ImageReader;
import javax.imageio.stream.ImageInputStream;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.beans.factory.annotation.Value;

@Service
public class ImageService {

    private static final long MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
    private static final int MAX_WIDTH = 3000;
    private static final int MAX_HEIGHT = 3000;

    private final Path blogUploadDirectory;

    public ImageService(
            @Value("${app.upload.dir}") String uploadDir) {
        this.blogUploadDirectory = Paths.get(uploadDir)
                .toAbsolutePath()
                .normalize()
                .resolve("blogs");
    }

    public String saveImage(MultipartFile file) {
        validateFileSize(file);

        String format = detectImageFormat(file);
        validateImageDimensions(file);

        String extention = switch (format) {
            case "jpeg" -> "jpg";
            case "png" -> "png";
            case "webp" -> "webp";
            default -> throw new IllegalArgumentException(
                "Unsupported image format"
            );
        };


        try {
            // Create directory if it doesn't exist
            Files.createDirectories(blogUploadDirectory);

            // Generate unique filename
            String fileName = UUID.randomUUID() + "." + extention;

            // Resolve destination path
            Path destination = blogUploadDirectory.resolve(fileName);

            // Save uploads file in disk
            file.transferTo(destination);

            return "/uploads/blogs/" + fileName;

        } catch (IOException e) {
            throw new RuntimeException("Failed to save image", e);
        }
    }

    private void validateFileSize(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("File is empty");
        }

        if (file.getSize() > MAX_FILE_SIZE) {
            throw new IllegalArgumentException("File size exceeds maximum allowed size");
        }
    }

    private String detectImageFormat(MultipartFile file) {

        try (InputStream inputStream = file.getInputStream();
                ImageInputStream imageInputStream = ImageIO.createImageInputStream(inputStream)) {

            if (imageInputStream == null) {
                throw new IllegalArgumentException("Invalid image file");
            }

            Iterator<ImageReader> readers = ImageIO.getImageReaders(imageInputStream);

            if (!readers.hasNext()) {
                throw new IllegalArgumentException("Unsupported image format");
            }

            ImageReader reader = readers.next();

            try {
                String format = reader.getFormatName().toLowerCase();

                if (!format.equals("jpeg")
                        && !format.equals("png")
                        && !format.equals("webp")) {

                    throw new IllegalArgumentException(
                            "Only JPEG, PNG and WebP images are allowed");
                }

                return format;

            } finally {
                reader.dispose();
            }

        } catch (IOException e) {
            throw new IllegalArgumentException(
                    "Unable to read image file", e);
        }
    }

    private void validateImageDimensions(MultipartFile file) {

        try (InputStream inputStream = file.getInputStream();
                ImageInputStream imageInputStream = ImageIO.createImageInputStream(inputStream)) {

            if (imageInputStream == null) {
                throw new IllegalArgumentException("Invalid image file");
            }

            Iterator<ImageReader> readers = ImageIO.getImageReaders(imageInputStream);

            if (!readers.hasNext()) {
                throw new IllegalArgumentException("Invalid image file");
            }

            ImageReader reader = readers.next();

            try {
                reader.setInput(imageInputStream);

                int width = reader.getWidth(0);
                int height = reader.getHeight(0);

                if (width > MAX_WIDTH || height > MAX_HEIGHT) {
                    throw new IllegalArgumentException(
                            "Image dimensions cannot exceed 3000 x 3000 pixels");
                }

            } finally {
                reader.dispose();
            }

        } catch (IOException e) {
            throw new IllegalArgumentException(
                    "Unable to read image dimensions", e);
        }
    }

    public void deleteImage(String imagePath) {
        if (imagePath == null || imagePath.isBlank()) {
            return;
        }

        String fileName = Paths.get(imagePath).getFileName().toString();
        Path imageFile = blogUploadDirectory.resolve(fileName).normalize();

        if (!imageFile.startsWith(blogUploadDirectory)) {
            throw new IllegalArgumentException("Invalid iamge path");
        }

        try {
            Files.deleteIfExists(imageFile);
        } catch (IOException e) {
            throw new IllegalArgumentException("Failed to delete image", e);
        }
    }


}
