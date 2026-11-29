import { useParams } from "react-router";

import BlogListItem from "../../blog/components/BlogListItem";
import blogs from "../../blog/data/blogs"

function CategoryPage() {
  const { slug } = useParams();

  const filteredBlogs = blogs.filter(
    (blog) => blog.category.toLowerCase() === slug.toLowerCase()
  );

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-12">
      <h1 className="text-3xl font-bold text-heading">
        Category: {slug}
      </h1>

      <div className="mt-8">
        {filteredBlogs.length > 0 ? (
          filteredBlogs.map((blog) => (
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