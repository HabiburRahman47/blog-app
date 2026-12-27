import { useNavigate, useParams } from "react-router"
import BlogForm from "../components/BlogForm"
import { useEffect, useState } from "react"
import { getAdminBlogById, updateBlog } from "../api/adminBlogApi"

export default function AdminBlogEditPage() {
    const {id} = useParams()
    const navigate = useNavigate()
    
    const [blog, setBlog] = useState(null)
    const [isLoading, setLoading] = useState(true)
    const [isSubmitting, setSubmitting] = useState(false)
    const [error, setError] = useState(null)

    useEffect(() => {
        async function fetchBlog() {
            try {
                const data = await getAdminBlogById(id)
                setBlog(data)
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        fetchBlog()
    }, [id])

    async function handleUpdate(blogData, image) {
        try {
            setSubmitting(true)
            await updateBlog(id, blogData, image)
            navigate("/admin/blogs")
        } catch (err) {
            setError(err.message)
        } finally {
            setSubmitting(false)
        }       
    }

    if (isLoading) {
        return <p>Loading blog...</p>
    }

    if (!blog) {
        return <p>{error || 'Blog not found.'}</p> 
    }
    
    return (
        <div>
            <h1 className="mb-4 text-2xl font-bold">
                Edit blog
            </h1>

            {error && (
                <p className="mb-4 text-red-600">{error}</p>
            )}

            <BlogForm
                initialData={blog}
                onSubmit={handleUpdate}
                isSubmitting={isSubmitting}
            />
        </div>
    )
}