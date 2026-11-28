import './CategoryFilter.css';

export default function CategoryFilter({ categories, selected, onChange }) {
  return (
    <div className="category-filter" role="group" aria-label="Filtrar por categoría">
      <button
        type="button"
        className={!selected ? 'chip chip--active' : 'chip'}
        onClick={() => onChange('')}
      >
        Todas
      </button>
      {categories.map((category) => (
        <button
          key={category.id}
          type="button"
          title={category.description}
          className={String(category.id) === String(selected) ? 'chip chip--active' : 'chip'}
          onClick={() => onChange(String(category.id))}
        >
          {category.name}
          <span className="chip__count">{category.product_count}</span>
        </button>
      ))}
    </div>
  );
}
