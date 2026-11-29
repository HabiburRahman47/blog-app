import { Link } from "react-router";

function NotFoundPage() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-6 py-12 text-center">

      <h1 className="text-4xl font-bold text-heading">
        404
      </h1>

      <h2 className="mt-4 text-2xl font-semibold text-heading">
        Page Not Found
      </h2>

      <p className="mt-3 text-muted">
        Sorry, the page you are looking for doesn't exist.
      </p>

      <Link
        to="/"
        className="mt-6 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white hover:bg-indigo-700"
      >
        Back to Home
      </Link>

    </main>
  );
}

export default NotFoundPage;