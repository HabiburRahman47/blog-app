import { getAdminCategories } from "../../admin/api/adminCategoryApi";
import { useState, useEffect } from "react";
import { Link } from "react-router";


function CategoriesPage() {
  const [categories, setCategories] = useState([])
  const [isloading, setIsLoading] = useState(false);

  useEffect(() => {
    async function loadCategoires() {
      setIsLoading(true)
      try {
        const data = await getAdminCategories();
        console.log("load category(user): ", data)
        setCategories(data)
      } catch(err) {
        console.log(err.message)
      } finally {
        setIsLoading(false)
      }
    }
    loadCategoires()
  }, [])

  if (isloading) {
    return <p>Loading page...</p>
  }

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