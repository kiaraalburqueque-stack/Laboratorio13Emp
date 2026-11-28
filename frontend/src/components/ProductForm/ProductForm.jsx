import { useEffect, useState } from 'react';
import './ProductForm.css';

const EMPTY_PRODUCT = {
  name: '',
  description: '',
  price: '',
  stock: '',
  category_id: '',
  image: null,
};

export default function ProductForm({ initialValues, categories, onSubmit, submitText, onCancel }) {
  const [values, setValues] = useState({ ...EMPTY_PRODUCT, ...initialValues });
  const [preview, setPreview] = useState(initialValues?.imageUrl || '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    if (!(values.image instanceof File)) return undefined;
    const url = URL.createObjectURL(values.image);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [values.image]);

  const handleChange = (event) => {
    const { name, value, files } = event.target;
    setValues((current) => ({ ...current, [name]: files ? files[0] || null : value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError(null);
    setFieldErrors({});
    try {
      await onSubmit(values);
    } catch (err) {
      setError(err.message);
      if (err.fields && typeof err.fields === 'object') setFieldErrors(err.fields);
      setSaving(false);
    }
  };

  const fieldError = (name) =>
    fieldErrors[name] ? <small className="field-error">{[].concat(fieldErrors[name]).join(' ')}</small> : null;

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      {error && (
        <div className="product-form__alert" role="alert">
          {error}
        </div>
      )}

      <label>
        Nombre
        <input name="name" value={values.name} onChange={handleChange} required maxLength={120} />
        {fieldError('name')}
      </label>

      <label>
        Descripción
        <textarea name="description" value={values.description} onChange={handleChange} rows={3} />
      </label>

      <div className="product-form__row">
        <label>
          Precio (S/)
          <input
            name="price"
            type="number"
            min="0"
            step="0.01"
            value={values.price}
            onChange={handleChange}
            required
          />
          {fieldError('price')}
        </label>
        <label>
          Stock
          <input
            name="stock"
            type="number"
            min="0"
            step="1"
            value={values.stock}
            onChange={handleChange}
            required
          />
          {fieldError('stock')}
        </label>
      </div>

      <label>
        Categoría
        <select name="category_id" value={values.category_id} onChange={handleChange} required>
          <option value="">Selecciona una categoría</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
        {fieldError('category_id')}
      </label>

      <label>
        Imagen
        <input name="image" type="file" accept="image/*" onChange={handleChange} />
        {fieldError('image')}
      </label>

      {preview && <img className="product-form__preview" src={preview} alt="Vista previa" />}

      <div className="product-form__actions">
        {onCancel && (
          <button type="button" className="btn btn--ghost" onClick={onCancel} disabled={saving}>
            Cancelar
          </button>
        )}
        <button type="submit" className="btn btn--primary" disabled={saving}>
          {saving ? 'Guardando...' : submitText}
        </button>
      </div>
    </form>
  );
}
