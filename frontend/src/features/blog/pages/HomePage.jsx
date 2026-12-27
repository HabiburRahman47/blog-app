import { useState, useEffect } from "react";

import BlogListItem from "../../blog/components/BlogListItem";
import Pagination from "../components/Pagination";
import { getBlogs } from "../api/blogApi";

function HomePage() {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  
  const [blogPage, setBlogPage] = useState({
    content: [],
    page: 0,
    size: 10,
    totalElements: 0,
    totalPages: 0,
    first: true,
    last: true
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadBlogs() {
      try {
        setLoading(true);
        setError(null);

        const data = await getBlogs({
          page: currentPage - 1,
          size: 10,
          search: search,
        });

        setBlogPage(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadBlogs();

  }, [currentPage, search]);

  // if (loading) {
  //   return <p> Loading blogs...</p>
  // }

  // if (error) {
  //   return <p>{error}</p>
  // }

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-12">
      <h1 className="text-4xl font-bold text-heading">
        Welcome to My Blog!
      </h1>

      <p className="mt-4 text-lg text-muted">
        Thoughts, tutorials, and experiences about software development.
      </p>

      <h2 className="mt-12 text-2xl font-semibold text-heading">
        Latest Articles
      </h2>

      <input
        className="mt-6 w-full border border-border rounded-lg px-4 py-3"
        type="text"
        value={search}
        onChange={(event) => {
          setSearch(event.target.value);
          setCurrentPage(1);
        }}
        placeholder="Search articles..."
      />


      {loading ? (
        <p className="mt-8 text-center text-muted">
          Loading blogs...
        </p>
      ) : error ? (
        <p className="mt-8 text-center text-red-500">
          {error}
        </p>
      ) :
      blogPage.content.length > 0 ? (
        blogPage.content.map((blog) => (
          <BlogListItem key={blog.id} blog={blog} />
        ))
      ) : (
        <p className="mt-8 text-center text-muted">
          No articles found. Try a different search or category.
        </p>
      )}

      <Pagination 
        currentPage={currentPage}
        totalPages={blogPage.totalPages}
        onPageChange={setCurrentPage}
      />
      
    </main>
  );
}

export default HomePage;