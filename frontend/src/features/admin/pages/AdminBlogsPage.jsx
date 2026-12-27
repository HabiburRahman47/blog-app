import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import { getAdminBlogs, deleteBlog } from "../api/adminBlogApi"
import AdminBlogTable from "../components/AdminBlogTable"

function AdminBlogsPage() {
    const [blogs, setBlogs] = useState([])
    const [isloading, setIsLoading] = useState(true)
    const [error, setError] = useState(null)

    const [page, setPage] = useState(0)
    const [totalPages, setTotalPages] = useState(0)

    const [searchInput, setSearchInput] = useState('')
    const [search, setSearch] = useState('')

    const navigate = useNavigate()

    async function fetchBlogs() {
        try {
            setIsLoading(true)
            setError(null)
            console.log("from admin blogs page")
            const data = await getAdminBlogs({
                page,
                size: 10,
                search
            })

            setBlogs(data.content)
            setTotalPages(data.totalPages)
        } catch (error) {
            setError(error.message)
        } finally {
            setIsLoading(false)
        }
    }

    function handleSearch(event) {
        event.preventDefault()

        setPage(0)
        setSearch(searchInput.trim())
    }

    async function handleDelete(blog) {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${blog.title}"?`
        )

        if (!confirmed) {
            return
        }

        try {
            await deleteBlog(blog.id)

            if (blogs.length === 1 && page > 0) {
                setPage(page - 1)
            } else {
                await fetchBlogs()
            }

        } catch (error) {
            setError(error.message)
        }
    }

    useEffect(() => {
        fetchBlogs()
    }, [page, search])

    if (isloading) {
        return <p>Loading blogs...</p>
    }

    if (error) {
        return <p className="text-red-600">{error}</p>
    }

    return (
        <div>
            <div className="mb-6 flex items-center justify-between">
                <h1 className="text-2xl font-bold mb-6">
                Manage Blogs
            </h1>

            <button
                onClick={() => navigate("/admin/blogs/create")}
                className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
                Create New Blog
            </button>
            </div>

            <form
                onSubmit={handleSearch}
                className="flex gap-2 mb-6"
            >
                <input
                    type="text"
                    value={searchInput}
                    onChange={(event) => setSearchInput(event.target.value)}
                    placeholder="Search blogs..."
                    className="border rounded px-4 py2"
                />

                <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                    Search
                </button>
            </form>

            <p className="mb-2">Total blogs: {blogs.length}</p>

            <AdminBlogTable
                blogs={blogs}
                onDelete={handleDelete}
            />

            {totalPages > 0 && (
                <div className="flex items-center gap-4 mt-6">
                    <button
                        disabled={page == 0}
                        onClick={() => setPage(page - 1)}
                        className="px-4 py-2 border rounded disabled:opacity-50"
                    >
                        Previous
                    </button>

                    <span>
                        Page {page + 1} of {totalPages}
                    </span>

                    <button
                        disabled={page >= totalPages - 1}
                        onClick={() => setPage(page + 1)}
                        className="px-4 py-2 border rounded disabled:opacity-50"
                    >
                        Next
                    </button>

                </div>
            )

            }
        </div>
    )
}

export default AdminBlogsPage