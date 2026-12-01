import { useState } from "react";

import BlogListItem from "../../blog/components/BlogListItem";
import blogs from "../../blog/data/blogs";
import Pagination from "../components/Pagination";

const PAGE_SIZE = 5;

function HomePage() {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  

  const categories = [...new Set(blogs.map((blog) => blog.category))];

  const [selectedCategory, setSelectedCategory] = useState("");

  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch =
      blog.title.toLowerCase().includes(search.toLowerCase()) ||
      blog.summary.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "" || blog.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Calculation for pagination values
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const endIndex = startIndex + PAGE_SIZE;

  const paginatedBlogs = filteredBlogs.slice(startIndex, endIndex);
  const totalPages = Math.ceil(filteredBlogs.length / PAGE_SIZE);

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

      <select
        className="mt-4 w-full rounded-lg border border-border px-4 py-3"
        value={selectedCategory}
        onChange={(event) => {
          setSelectedCategory(event.target.value);
          setCurrentPage(1);
        }}
      >
        <option value="">All Categories</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>


      {paginatedBlogs.length > 0 ? (
        paginatedBlogs.map((blog) => (
          <BlogListItem key={blog.id} blog={blog} />
        ))
      ) : (
        <p className="mt-8 text-center text-muted">
          No articles found. Try a different search or category.
        </p>
      )}

      <Pagination 
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
      
    </main>
  );
}

export default HomePage;