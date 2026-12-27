import { useEffect, useState } from "react";
import { getAdminCategories, createCategory, updateCategory, deleteCategory } from "../api/adminCategoryApi";

function AdminCategoriesPage() {
    const [categories, setCategories] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    const [categoryName, setCategoryName] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [formError, setFormError] = useState("")

    const [editingCategory, setEditingCategory] = useState(null)

    const [deletingId, setDeletingId] = useState(null)
    const [deleteError, setDeleteError] = useState("")


    useEffect(() => {
        async function loadCategories() {
            try {
                const data = await getAdminCategories();
                setCategories(data);
            } catch (err) {
                setError(err.message || "Failed to load categories.");
            } finally {
                setIsLoading(false);
            }
        }

        loadCategories();
    }, []);

    async function handleSubmit(event) {
        event.preventDefault();

        const name = categoryName.trim();

        if (!name) {
            setFormError("Category name is required.");
            return;
        }

        setIsSubmitting(true);
        setFormError("");

        try {
            if (editingCategory) {
                const updatedCategory = await updateCategory(
                    editingCategory.id,
                    { name }
                );

                setCategories((previous) =>
                    previous.map((category) =>
                        category.id === updatedCategory.id
                            ? updatedCategory
                            : category
                    )
                );
            } else {
                const newCategory = await createCategory({ name });

                setCategories((previous) => [...previous, newCategory]);
            }

            setEditingCategory(null);
            setCategoryName("");
        } catch (err) {
            setFormError(err.message || "Failed to save category.");
        } finally {
            setIsSubmitting(false);
        }
    }

    function handleEditCategory(category) {
        setEditingCategory(category)
        setCategoryName(category.name)
        setFormError("")
    }

    function handleCancelEdit() {
        setEditingCategory(null)
        setCategoryName("")
        setFormError("")
    }

    async function handleDeleteCategory(category) {
    const confirmed = window.confirm(
        `Are you sure you want to delete "${category.name}"?`
    );

    if (!confirmed) {
        return;
    }

    setDeletingId(category.id);
    setDeleteError("");

    try {
        await deleteCategory(category);

        setCategories((previous) =>
            previous.filter((item) => item.id !== category.id)
        );

        if (editingCategory?.id === category.id) {
            handleCancelEdit();
        }
    } catch (err) {
        setDeleteError(
            err.message || "Failed to delete category."
        );
    } finally {
        setDeletingId(null);
    }
}


    if (isLoading) {
        return <p className="text-gray-500">Loading categories...</p>;
    }

    if (error) {
        return <p className="text-red-600">{error}</p>;
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">
                    Categories
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                    Manage your blog categories.
                </p>
            </div>

            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                <div className="border-b border-gray-200 px-6 py-4">
                    <h2 className="font-semibold text-gray-800">
                        All Categories ({categories.length})
                    </h2>
                </div>

                {/* <form className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                    <h2 className="text-lg font-semibold text-gray-900">
                        Create Category
                    </h2>

                    <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                        <input 
                            type="text" 
                            className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none" 
                        />

                        <button
                            type="submit"
                            className="bg-blue-600 rounded-lg px-5 py-2 text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            Add Category
                        </button>
                    </div>
                </form> */}
                <form
                    onSubmit={handleSubmit}
                    className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
                >
                    <h2 className="text-lg font-semibold text-gray-900">
                        {editingCategory ? "Edit Category" : "Create Category"}
                    </h2>

                    <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                        <input
                            type="text"
                            value={categoryName}
                            onChange={(event) => setCategoryName(event.target.value)}
                            placeholder="Enter category name"
                            maxLength={100}
                            required
                            className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
                        />

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {isSubmitting ? "Saving..."
                                : editingCategory ? "Update Category"
                                    : "Add Category"}
                        </button>
                        {editingCategory && (
                            <button
                                type="button"
                                onClick={handleCancelEdit}
                                disabled={isSubmitting}
                                className="rounded-lg border border-gray-300 px-5 py-2 text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                            >
                                Cancel
                            </button>
                        )}
                    </div>

                    {formError && (
                        <p className="mt-2 text-sm text-red-600">
                            {formError}
                        </p>
                    )}

                    {deleteError && (
    <p className="text-sm text-red-600">
        {deleteError}
    </p>
)}
                </form>

                {categories.length === 0 ? (
                    <p className="px-6 py-8 text-center text-gray-500">
                        No categories found.
                    </p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-gray-50 text-gray-600">
                                <tr>
                                    <th className="px-6 py-3">Name</th>
                                    <th className="px-6 py-3">Slug</th>
                                    <th className="px-6 py-3">Created At</th>
                                    <th className="px-6 py-3">Actions</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-100">
                                {categories.map((category) => (
                                    <tr key={category.id}>
                                        <td className="px-6 py-4 font-medium text-gray-900">
                                            {category.name}
                                        </td>
                                        <td className="px-6 py-4 text-gray-600">
                                            {category.slug}
                                        </td>
                                        <td className="px-6 py-4 text-gray-600">
                                            {new Date(
                                                category.createdAt
                                            ).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4">
                                            <button
                                                type="button"
                                                onClick={() => handleEditCategory(category)}
                                                disabled={isSubmitting}
                                                className="font-medium text-blue-600 hover:text-blue-800 disabled:opacity-50"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handleDeleteCategory(category)}
                                                disabled={deletingId === category.id}
                                                className="ml-4 font-medium text-red-600 hover:text-red-800 disabled:opacity-50"
                                            >
                                                {deletingId === category.id ? "Deleting..." : "Delete"}
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

export default AdminCategoriesPage;