import { useCallback, useEffect, useState } from 'react';
import productService from '../services/productService';

export default function useProducts(categoryId) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await productService.list({ category: categoryId });
      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [categoryId]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const removeProduct = async (id) => {
    await productService.remove(id);
    setProducts((current) => current.filter((product) => product.id !== id));
  };

  return { products, loading, error, reload: loadProducts, removeProduct };
}
