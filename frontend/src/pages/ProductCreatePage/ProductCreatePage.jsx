import { useNavigate } from 'react-router-dom';
import ProductForm from '../../components/ProductForm/ProductForm';
import RequestStatus from '../../components/RequestStatus/RequestStatus';
import useCategories from '../../hooks/useCategories';
import productService from '../../services/productService';

export default function ProductCreatePage() {
  const navigate = useNavigate();
  const { categories, loading, error } = useCategories();

  const handleSubmit = async (values) => {
    await productService.create(values);
    navigate('/');
  };

  return (
    <section className="form-page">
      <h1>Nuevo producto</h1>
      <p>Completa los datos para agregar un producto al catálogo.</p>
      <RequestStatus loading={loading} error={error} loadingText="Cargando categorías..." />
      {!loading && !error && (
        <ProductForm
          categories={categories}
          onSubmit={handleSubmit}
          onCancel={() => navigate('/')}
          submitText="Guardar producto"
        />
      )}
    </section>
  );
}
