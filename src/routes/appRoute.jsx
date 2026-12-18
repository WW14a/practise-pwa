import { Routes, Route } from "react-router-dom";
import HomePage from "../pages/home";
import ProductPage from "../pages/productDetails";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />

      <Route path="/products/:id" element={<ProductPage />} />

      <Route
        path="*"
        element={<h1 className="p-10 text-center">404 - Page Not Found</h1>}
      />
    </Routes>
  );
}

export default AppRoutes;
