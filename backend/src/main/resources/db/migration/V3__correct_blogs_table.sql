-- Correct the featured image column name
ALTER TABLE blogs
RENAME COLUMN feature_image_path TO featured_image_path;

-- Ensure existing records have timestamps
UPDATE blogs
SET 
    created_at = COALESCE(created_at, CURRENT_TIMESTAMP),
    updated_at = COALESCE(updated_at, CURRENT_TIMESTAMP);

-- Make timestamps mandatory
ALTER TABLE blogs
ALTER COLUMN created_at SET NOT NULL,
ALTER COLUMN updated_at SET NOT NULL;