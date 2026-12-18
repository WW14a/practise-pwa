import { Routes, Route } from "react-router-dom";
import HomePage from "../pages/home";
import ProductPage from "../pages/productDetails";
import CacheStrategyPage from "../pages/cacheStrategies";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />

      <Route path="/products/:id" element={<ProductPage />} />
      <Route path="/cache-strategies" element={<CacheStrategyPage />} />

      <Route
        path="*"
        element={<h1 className="p-10 text-center">404 - Page Not Found</h1>}
      />
    </Routes>
  );
}

export default AppRoutes;
