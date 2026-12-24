import { NavLink, Outlet, useNavigate } from 'react-router'
import { useAuth } from '../../auth/context/AuthContext'

export default function AdminLayout() {
    const { user, logout } = useAuth()
    const navigate = useNavigate()

    async function handleLogout() {
        try {
            await logout()
            navigate("/admin/login", {replace: true})
        }catch (err) {
            console.log("logout failed: ", err)
        }
    }


  return (
    <div className="min-h-screen bg-gray-100">

      {/* Header */}
      <header className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold">
          Blog Admin
        </h1>

        <div className="flex items-center gap-4">
            <span className="text-sm text-gray-300">
                {user?.email}
            </span>

            <button
                onClick={handleLogout}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm hover:bg-red-700"
            >
                Logout
            </button>
        </div>
      </header>

      <div className="flex">

        {/* Sidebar */}
        <aside className="w-64 min-h-screen bg-white border-r p-5">
          <nav className="space-y-2">
            <NavLink
              to="/admin"
              end
              className={({ isActive }) =>
                `block rounded-lg px-4 py-2 ${
                  isActive
                    ? 'bg-blue-100 text-blue-700 font-semibold'
                    : 'text-gray-700 hover:bg-gray-100'
                }`
              }
            >
              Dashboard
            </NavLink>

            <NavLink
             to="/admin/blogs"
            >
                All Blogs
            </NavLink>
          </nav>
        </aside>

        {/* Main content */}
        <main className="flex-1 p-8">
          <Outlet />
        </main>

      </div>
    </div>
  )
}