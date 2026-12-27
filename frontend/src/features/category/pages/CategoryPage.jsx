import { useParams } from "react-router";
import { useState, useEffect } from "react";
import BlogListItem from "../../blog/components/BlogListItem";
import blogs from "../../blog/data/blogs"
import { getBlogs } from "../../blog/api/blogApi";

function CategoryPage() {
  const { slug } = useParams();
  const [currentPage, setCurrentPage] = useState(1)

  const [blogPage, setBlogPage] = useState({
    content: [],
    page: 0,
    size: 10,
    totalElements: 0,
    totalPages: 0,
    first: true,
    last: true
  })

  useEffect(() => {
    async function loadBlogs() {
      try {
        const data = await getBlogs({
          page: currentPage -1,
          size: 10,
          category: slug
        })

        console.log(data)

        setBlogPage(data)
      } catch (err) {
        console.log(err)
      }
    }
    loadBlogs()
  }, [slug, currentPage])

  const filteredBlogs = blogs.filter(
    (blog) => blog.category.toLowerCase() === slug.toLowerCase()
  );

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-12">
      <h1 className="text-3xl font-bold text-heading">
        Category: {slug}
      </h1>

      <div className="mt-8">
        {blogPage.content.length > 0 ? (
          blogPage.content.map((blog) => (
            <BlogListItem key={blog.id} blog={blog} />
          ))
        ) : (
          <p className="text-muted">No blogs found in this category.</p>
        )}
      </div>
    </main>
  );
}

export default CategoryPage