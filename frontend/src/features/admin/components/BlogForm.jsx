import { useState, useEffect } from "react"
import { getAdminCategories } from "../api/adminCategoryApi"

function BlogForm({
    initialData = {},
    onSubmit,
    isSubmitting = false
}) {
    const [title, setTitle] = useState(initialData.title || "")
    const [summary, setSummary] = useState(initialData.summary || "")
    const [content, setContent] = useState(initialData.content || "")
    const [categoryId, setCategoryId] = useState(initialData.categoryId || "")
    const [image, setImage] = useState(null)
    const [removeFeaturedImage, setRemoveFeaturedImage] = useState(false)

    const [categories, setCategories] = useState([]);
    const [isLoadingCategories, setIsLoadingCategories] = useState(true);
    const [categoryError, setCategoryError] = useState("")

    const isEditMode = Boolean(initialData.id)

    useEffect(() => {
        async function laodCategories() {
            try {
                const data = await getAdminCategories();
                console.log("loaded categories: ", data)
                setCategories(data)
            } catch(err) {
                setCategoryError(err.message || "Failed to load categories.")
            } finally {
                setIsLoadingCategories(false)
            }
        }

        laodCategories()
    },[])

    function handleSubmit(event) {
        event.preventDefault()

        const blogData = {
            title: title.trim(),
            summary: summary.trim(),
            content: content.trim(),
            categoryId: categoryId ? Number(categoryId) : null,
            removeFeaturedImage
        }

        onSubmit(blogData, image)
    }

    function handleChange(event) {
        setCategoryId(event.target.value)
    }

    const inputClass =
        "mt-2 w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"

    const labelClass =
        "block text-sm font-semibold text-gray-700"

    return (
        <form onSubmit={handleSubmit} className="space-y-6">

            {/* Basic Information */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

                <div className="mb-6 border-b border-gray-100 pb-4">
                    <h2 className="text-lg font-semibold text-gray-900">
                        Blog Information
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Provide the basic information about your blog.
                    </p>
                </div>

                <div className="space-y-5">

                    {/* Title */}
                    <div>
                        <label className={labelClass}>
                            Blog Title <span className="text-red-500">*</span>
                        </label>

                        <input
                            type="text"
                            value={title}
                            onChange={(event) => setTitle(event.target.value)}
                            placeholder="Enter your blog title"
                            className={inputClass}
                            required
                            maxLength={200}
                        />
                    </div>

                    {/* Summary */}
                    <div>
                        <label className={labelClass}>
                            Summary
                        </label>

                        <textarea
                            value={summary}
                            onChange={(event) => setSummary(event.target.value)}
                            placeholder="Write a short description of your blog..."
                            rows={3}
                            maxLength={500}
                            className={`${inputClass} resize-y`}
                        />

                        <p className="mt-1 text-right text-xs text-gray-400">
                            {summary.length}/500 characters
                        </p>
                    </div>

                    {/* Content */}
                    <div>
                        <label className={labelClass}>
                            Blog Content <span className="text-red-500">*</span>
                        </label>

                        <textarea
                            value={content}
                            onChange={(event) => setContent(event.target.value)}
                            placeholder="Write your blog content here..."
                            rows={12}
                            className={`${inputClass} resize-y leading-7`}
                            required
                        />

                        <p className="mt-1 text-xs text-gray-400">
                            Write the complete content of your blog.
                        </p>
                    </div>

                    {/* Category */}
                    <div className="space-y-2">
                        <label 
                            htmlFor="categoryId"
                            className={labelClass}
                        >
                            Category ID
                        </label>

                        {/* <input
                            type="number"
                            min="1"
                            step="1"
                            value={categoryId}
                            onChange={(event) => setCategoryId(event.target.value)}
                            placeholder="Enter category ID"
                            className={inputClass}
                        /> */}

                        <select 
                            name="categoryId" 
                            id="categoryId"
                            value={categoryId ?? ""}
                            onChange={handleChange}
                            disabled={isLoadingCategories || !!categoryError}
                            className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none disabled:bg-gray-100"
                        >
                            <option 
                                value=""
                            >
                                {isLoadingCategories
                                    ? "Loading categories..." 
                                    : "Select a category"}
                            </option>
                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                    </div>

                            {/* className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none disabled:bg-gray-100" */}

                </div>
            </div>

            {/* Featured Image */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

                <div className="mb-6 border-b border-gray-100 pb-4">
                    <h2 className="text-lg font-semibold text-gray-900">
                        Featured Image
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Upload an image to represent your blog.
                    </p>
                </div>

                {/* Existing Image */}
                {initialData.featuredImagePath && !removeFeaturedImage && (
                    <div className="mb-5">
                        <p className="mb-2 text-sm font-medium text-gray-700">
                            Current Image
                        </p>

                        <img
                            src={initialData.featuredImagePath}
                            alt="Current featured image"
                            className="h-48 w-full rounded-lg border border-gray-200 object-cover sm:w-80"
                        />
                    </div>
                )}

                {/* Remove Existing Image */}
                {initialData.featuredImagePath && (
                    <label className="mb-5 flex cursor-pointer items-center gap-2 text-sm text-gray-600">
                        <input
                            type="checkbox"
                            checked={removeFeaturedImage}
                            disabled={Boolean(image)}
                            onChange={(event) =>
                                setRemoveFeaturedImage(event.target.checked)
                            }
                            className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />

                        Remove current featured image
                    </label>
                )}

                {/* Image Upload */}
                <div>
                    <label className={labelClass}>
                        {isEditMode ? "Replace Image" : "Upload Image"}
                    </label>

                    <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={(event) => {
                            const selectedImage = event.target.files[0] || null

                            setImage(selectedImage)

                            if (selectedImage) {
                                setRemoveFeaturedImage(false)
                            }
                        }}
                        className="mt-2 block w-full cursor-pointer rounded-lg border border-dashed border-gray-300 bg-gray-50 p-4 text-sm text-gray-600 file:mr-4 file:rounded-lg file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:font-medium file:text-blue-700 hover:file:bg-blue-100"
                    />

                    {image && (
                        <p className="mt-2 text-sm text-green-700">
                            Selected: {image.name}
                        </p>
                    )}

                    <p className="mt-2 text-xs text-gray-400">
                        Supported formats: JPEG, PNG, WebP. Maximum size: 5 MB.
                    </p>
                </div>
            </div>

            {/* Form Actions */}
            <div className="flex flex-col-reverse justify-end gap-3 rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:flex-row">

                <button
                    type="button"
                    onClick={() => window.history.back()}
                    disabled={isSubmitting}
                    className="rounded-lg border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 disabled:opacity-50"
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {isSubmitting
                        ? "Saving..."
                        : isEditMode
                            ? "Update Blog"
                            : "Create Blog"
                    }
                </button>

            </div>

        </form>
    )
}

export default BlogForm