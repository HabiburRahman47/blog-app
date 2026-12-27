import { Routes, Route } from "react-router"

import PublicLayout from "./layouts/PublicLayout";
import HomePage from "./features/blog/pages/HomePage";
import BlogDetailsPage from "./features/blog/pages/BlogDetailsPage"
import NotFoundPage from "./pages/NotFoundPage";
import CategoriesPage from "./features/category/pages/CategoriesPage";
import CategoryPage from "./features/category/pages/CategoryPage";
import AboutPage from "./pages/AboutPage"

import AdminLoginPage from "./features/auth/pages/AdminLoginPage";    
import ProtectedRoute from "./features/auth/components/ProtectedRoute";
import AdminLayout from "./features/admin/layouts/AdminLayout";
import AdminDashboardPage from "./features/admin/pages/AdminDashboardPage";
import AdminBlogsPage from "./features/admin/pages/AdminBlogsPage";
import BlogForm from "./features/admin/components/BlogForm";
import AdminBlogEditPage from "./features/admin/pages/AdminBlogEditPage";
import AdminBlogCreatePage from "./features/admin/pages/AdminBlogCreatePage";
import AdminCategoriesPage from "./features/admin/pages/AdminCategoriesPage";

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/blog/:slug" element={<BlogDetailsPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/categories/:slug" element={<CategoryPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Route>

        {/* Public admin login */}
        <Route path="/admin/login" element={<AdminLoginPage />} />

        {/* Protected admin routes */}
        <Route element={<ProtectedRoute />}>
         <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboardPage />} />
            <Route path="blogs" element={<AdminBlogsPage />} />
            <Route path="blogs/create" element={<AdminBlogCreatePage />} />
            <Route path="blogs/:id/edit" element={<AdminBlogEditPage />} />
            <Route path="categories" element={<AdminCategoriesPage />} />
         </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  )
}

export default App