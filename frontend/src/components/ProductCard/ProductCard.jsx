import { Link } from 'react-router-dom';
import './ProductCard.css';

const priceFormatter = new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' });

export default function ProductCard({ product, onDelete }) {
  const { id, name, description, price, stock, image, category } = product;

  return (
    <article className="product-card">
      <div className="product-card__image">
        {image ? <img src={image} alt={name} /> : <span>Sin imagen</span>}
        <span className="product-card__category" title={category.description}>
          {category.name}
        </span>
      </div>
      <div className="product-card__body">
        <h3>{name}</h3>
        <p className="product-card__description">{description}</p>
        <div className="product-card__meta">
          <strong>{priceFormatter.format(Number(price))}</strong>
          <span className={stock > 0 ? 'stock' : 'stock stock--empty'}>
            {stock > 0 ? `${stock} en stock` : 'Agotado'}
          </span>
        </div>
      </div>
      <div className="product-card__actions">
        <Link to={`/products/${id}/edit`} className="btn btn--ghost">
          Editar
        </Link>
        <button type="button" className="btn btn--danger" onClick={() => onDelete(product)}>
          Eliminar
        </button>
      </div>
    </article>
  );
}
