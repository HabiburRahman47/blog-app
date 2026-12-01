import { useParams } from "react-router";
import blogs from "../data/blogs";

function BlogDetailsPage() {
    const { slug } = useParams();

    const blog = blogs.find(
        (blog) => blog.slug.toLowerCase() === slug.toLowerCase()
    );

    if (!blog) {
        return (
            <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-12">
                <h1 className="text-2xl font-bold text-heading">
                    Blog not found
                </h1>
            </main>
        );
    }

    return (
        <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-12">
            <article>
                <h1 className="text-3xl font-bold leading-tight text-heading sm:text-4xl">
                    {blog.title}
                </h1>

                <div className="mt-4 flex items-center gap-3 text-sm text-muted">
                    <time>{blog.createdAt}</time>
                    <span>·</span>
                    <span>{blog.category}</span>
                </div>

                <p className="mt-8 text-lg leading-8 text-muted">
                    {blog.summary}
                </p>

                <div className="article-content mt-8 whitespace-pre-line text-base leading-8 text-heading">
                    {blog.content}
                </div>
            </article>
        </main>
    );
}

export default BlogDetailsPage;