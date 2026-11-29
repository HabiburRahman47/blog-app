import { Link } from "react-router";

const categories = [
  { id: 1, name: "Java", slug: "java" },
  { id: 2, name: "DevOps", slug: "devops" },
  { id: 3, name: "Software Engineering", slug: "software-engineering" },
];

function CategoriesPage() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-12">
      <h1 className="text-3xl font-bold text-heading">
        Categories
      </h1>

      <div className="mt-8 space-y-4">
        {categories.map((category) => (
          <div key={category.id}>
            <Link
              to={`/categories/${category.slug}`}
              className="text-lg font-medium text-accent hover:underline"
            >
              {category.name}
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}

export default CategoriesPage;