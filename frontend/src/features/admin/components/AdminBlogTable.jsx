import { Link } from "react-router"

function AdminBlogTable({blogs, onDelete}) {

    if (blogs.length == 0) {
        return <p>No blogs found.</p>
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full border-collapse">
                <thead>
                    <tr className="bg-gray-100 text-left">
                        <th className="border p-3">Title</th>
                        <th className="border p-3">Category</th>
                        <th className="border p-3">Created</th>
                        <th className="border p-3">Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {blogs.map(blog => (
                        <tr
                            key={blog.id}
                        >
                            <td className="border p-3">{blog.title}</td>
                            <td className="border p-3">{blog.categoryName || 'Uncategorized'}</td>
                            <td className="border p-3">{blog.createdAt ? new Date(blog.createdAt).toLocaleDateString() : '_'}</td>
                            <td className="border p-3">
                                
                                <Link
                                    to={`/admin/blogs/${blog.id}/edit`}
                                    className="mr-3 text-blue-600"
                                >
                                    Edit
                                </Link>

                                <button 
                                    type="button" 
                                    onClick={() => onDelete(blog)}
                                    className="text-red-600 mr-3"
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default AdminBlogTable