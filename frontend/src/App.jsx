import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import CatalogPage from './pages/CatalogPage/CatalogPage';
import ProductCreatePage from './pages/ProductCreatePage/ProductCreatePage';
import ProductEditPage from './pages/ProductEditPage/ProductEditPage';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<CatalogPage />} />
          <Route path="/products/new" element={<ProductCreatePage />} />
          <Route path="/products/:id/edit" element={<ProductEditPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="app-footer">TechStore · Lab 13 · Django REST + React</footer>
    </BrowserRouter>
  );
}
