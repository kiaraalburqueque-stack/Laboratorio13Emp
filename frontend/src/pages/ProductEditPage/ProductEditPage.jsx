import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ProductForm from '../../components/ProductForm/ProductForm';
import RequestStatus from '../../components/RequestStatus/RequestStatus';
import useCategories from '../../hooks/useCategories';
import productService from '../../services/productService';

export default function ProductEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { categories, loading: loadingCategories, error: categoriesError } = useCategories();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    productService
      .get(id)
      .then((data) => active && setProduct(data))
      .catch((err) => active && setError(err.message))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [id]);

  const handleSubmit = async (values) => {
    await productService.update(id, values);
    navigate('/');
  };

  const isLoading = loading || loadingCategories;
  const loadError = error || categoriesError;

  return (
    <section className="form-page">
      <h1>Editar producto</h1>
      <p>Modifica los datos y guarda los cambios.</p>
      <RequestStatus loading={isLoading} error={loadError} loadingText="Cargando producto..." />
      {!isLoading && !loadError && product && (
        <ProductForm
          categories={categories}
          initialValues={{
            name: product.name,
            description: product.description,
            price: product.price,
            stock: product.stock,
            category_id: product.category.id,
            imageUrl: product.image,
          }}
          onSubmit={handleSubmit}
          onCancel={() => navigate('/')}
          submitText="Guardar cambios"
        />
      )}
    </section>
  );
}
