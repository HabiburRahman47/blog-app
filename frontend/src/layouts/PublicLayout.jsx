import { Outlet } from "react-router";

import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
}

export default PublicLayout;