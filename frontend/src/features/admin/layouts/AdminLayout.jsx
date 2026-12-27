import { NavLink, Outlet, useNavigate } from "react-router"
import { useAuth } from "../../auth/context/AuthContext"

export default function AdminLayout() {
    const navigate = useNavigate()
    const { user, logout } = useAuth()

    async function handleLogout() {
        try {
            await logout()
            navigate("/admin/login", { replace: true })
        } catch (error) {
            console.error("Logout failed:", error)
        }
    }

    const navLinkClass = ({ isActive }) =>
        `block rounded-lg px-4 py-3 transition ${
            isActive
                ? "bg-blue-600 text-white"
                : "text-gray-700 hover:bg-gray-200"
        }`

    return (
        <div className="min-h-screen bg-gray-100">

            {/* Header */}
            <header className="flex items-center justify-between bg-gray-900 px-6 py-4 text-white">
                <h1 className="text-xl font-bold">
                    Blog Admin
                </h1>

                <div className="flex items-center gap-4">
                    <span className="text-sm text-gray-300">
                        {user?.email || "Administrator"}
                    </span>

                    <button
                        onClick={handleLogout}
                        className="rounded-lg bg-red-600 px-4 py-2 text-sm hover:bg-red-700"
                    >
                        Logout
                    </button>
                </div>
            </header>

            <div className="flex min-h-[calc(100vh-64px)]">

                {/* Sidebar */}
                <aside className="w-64 shrink-0 bg-white p-4 shadow-sm">

                    <nav className="space-y-2">

                        <NavLink
                            to="/admin"
                            end
                            className={navLinkClass}
                        >
                            Dashboard
                        </NavLink>

                        <NavLink
                            to="/admin/blogs"
                            end
                            className={navLinkClass}
                        >
                            Manage Blogs
                        </NavLink>

                        <NavLink
                            to="/admin/blogs/create"
                            className={navLinkClass}
                        >
                            + Create New Blog
                        </NavLink>

                        <NavLink
                            to="/admin/categories"
                            className={navLinkClass}
                        >
                            Manage Categories
                        </NavLink>

                    </nav>
                </aside>

                {/* Main Content */}
                <main className="min-w-0 flex-1 p-8">
                    <Outlet />
                </main>

            </div>
        </div>
    )
}