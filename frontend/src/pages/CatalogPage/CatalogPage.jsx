import { Link, useSearchParams } from 'react-router-dom';
import CategoryFilter from '../../components/CategoryFilter/CategoryFilter';
import ProductCard from '../../components/ProductCard/ProductCard';
import RequestStatus from '../../components/RequestStatus/RequestStatus';
import useCategories from '../../hooks/useCategories';
import useProducts from '../../hooks/useProducts';
import './CatalogPage.css';

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get('category') || '';

  const { categories, error: categoriesError, reload: reloadCategories } = useCategories();
  const { products, loading, error, reload, removeProduct } = useProducts(selectedCategory);

  const handleCategoryChange = (categoryId) => {
    setSearchParams(categoryId ? { category: categoryId } : {});
  };

  const handleDelete = async (product) => {
    if (!window.confirm(`¿Eliminar "${product.name}" del catálogo?`)) return;
    try {
      await removeProduct(product.id);
      reloadCategories();
    } catch (err) {
      window.alert(err.message);
    }
  };

  return (
    <section className="catalog-page">
      <div className="catalog-page__header">
        <div>
          <h1>Catálogo de productos</h1>
          <p>Encuentra laptops, smartphones y accesorios al mejor precio.</p>
        </div>
        <Link to="/products/new" className="btn btn--primary">
          + Nuevo producto
        </Link>
      </div>

      {categoriesError ? (
        <p className="catalog-page__warning">No se pudieron cargar las categorías: {categoriesError}</p>
      ) : (
        <CategoryFilter
          categories={categories}
          selected={selectedCategory}
          onChange={handleCategoryChange}
        />
      )}

      <RequestStatus loading={loading} error={error} onRetry={reload} loadingText="Cargando productos..." />

      {!loading && !error && products.length === 0 && (
        <p className="catalog-page__empty">No hay productos en esta categoría todavía.</p>
      )}

      {!loading && !error && products.length > 0 && (
        <>
          <p className="catalog-page__count">{products.length} producto(s)</p>
          <div className="catalog-page__grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} onDelete={handleDelete} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
