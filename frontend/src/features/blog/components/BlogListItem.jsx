import { Link } from "react-router"

function BlogListItem({ blog }) {
  return (
    <article className="border-b border-border py-8">

      <h2 className="text-2xl font-semibold text-heading">
        <Link to={`/blog/${blog.slug}`} className="hover:text-accent">
          {blog.title}
        </Link>
      </h2>

      <p className="mt-2 text-sm text-muted">
        {blog.createdAt} · {blog.category}
      </p>

      <p className="mt-4 text-base leading-7 text-muted">
        {blog.summary}
      </p>

      <Link
        to={`/blog/${blog.slug}`}
        className="mt-4 inline-block text-sm font-medium text-accent hover:underline"
      >
        Read article →
      </Link>

    </article>
  )
}

export default BlogListItem