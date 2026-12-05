package com.blogapp.backend.utils;

import java.text.Normalizer;
import java.util.Locale;

public final class SlugGenerator {
    private SlugGenerator() {
    }

    public static String generate(String value) {
        String normalized = Normalizer.normalize(
            value,
            Normalizer.Form.NFD
        );

        return normalized
                .replaceAll("\\p{M}", "")
                .toLowerCase(Locale.ROOT)
                .trim()
                .replaceAll("[^a-z0-9]+", "-")
                .replaceAll("^-|-$", "");
    }
}
