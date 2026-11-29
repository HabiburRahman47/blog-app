import BlogListItem from "../../blog/components/BlogListItem";
import blogs from "../../blog/data/blogs";

function HomePage() {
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

      {blogs.map((blog) => (
        <BlogListItem key={blog.id} blog={blog} />
      ))}
    </main>
  );
}

export default HomePage;