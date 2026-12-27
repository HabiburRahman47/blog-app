import { useState } from "react"
import { useNavigate } from "react-router"
import BlogForm from "../components/BlogForm"
import { createBlog } from "../api/adminBlogApi"

export default function AdminBlogCreatePage() {
    const navigate = useNavigate()

    const [isSubmitting, setSubmitting] = useState(false)
    const [error, setError] = useState(null)

    async function handleCreate(blogData, image) {
        try {
            setSubmitting(true)
            setError(null)

            await createBlog(blogData, image)

            navigate("/admin/blogs")
        } catch (err) {
            setError(err.message)
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <div>
            <h1 className="mb-4 text-2xl font-bold">
                Create New Blog
            </h1>

            {error && (
                <p className="mb-4 text-red-600">
                    {error}
                </p>
            )}

            <BlogForm
                onSubmit={handleCreate}
                isSubmitting={isSubmitting}
            />
        </div>
    )
}