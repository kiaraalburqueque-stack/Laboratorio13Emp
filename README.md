# Lab 13 – Estructura de comercio electrónico (Django + React)

**TechStore** es la base de una tienda en línea. El catálogo vive en un backend con Django REST Framework y se muestra en un frontend hecho con React (Vite). En este laboratorio quedó armado el catálogo completo: categorías, productos con imagen, filtro por categoría y el CRUD de productos desde la web.

Curso: Desarrollo de Aplicaciones Empresariales · Semana 13 · Docente: Michael Montgomery Rosell

## Estructura del repositorio

```
Lab13Emp/
├── backend/                     # Servidor: Django + Django REST Framework
│   ├── config/                  # Proyecto Django (settings, urls raíz)
│   ├── catalog/                 # App del catálogo (una app por responsabilidad)
│   │   ├── models.py            # Category y Product
│   │   ├── serializers.py       # Serializadores, con la categoría anidada en el producto
│   │   ├── views.py             # ViewSets
│   │   ├── urls.py              # Router de DRF
│   │   ├── admin.py             # Admin con listados, filtros y búsqueda
│   │   ├── tests.py             # Pruebas de la API
│   │   ├── seed_images/         # Imágenes de los productos de ejemplo
│   │   ├── management/commands/seed_catalog.py
│   │   └── migrations/
│   ├── requirements.txt
│   └── .env.example             # Variables de entorno (sin credenciales en settings.py)
└── frontend/                    # Cliente: React + Vite
    ├── src/
    │   ├── services/            # Capa de servicios: el único lugar que habla con la API
    │   │   ├── apiClient.js     # Instancia de Axios con la URL base
    │   │   ├── productService.js
    │   │   └── categoryService.js
    │   ├── hooks/               # useProducts, useCategories
    │   ├── components/          # Una carpeta por componente (jsx + css)
    │   │   ├── Navbar/  ProductCard/  CategoryFilter/  ProductForm/  RequestStatus/
    │   ├── pages/
    │   │   ├── CatalogPage/  ProductCreatePage/  ProductEditPage/
    │   ├── App.jsx              # Rutas
    │   └── main.jsx
    └── .env.example
```

## Reparto entre servidor y cliente

**Servidor (Django).** Guarda los datos, valida y expone la API REST. Se encarga de:

- Los modelos `Category` y `Product` (nombre, descripción, precio, existencias e imagen) y sus migraciones.
- El panel de administración, con listados, filtros por categoría y fecha, búsqueda y miniatura de la imagen.
- Los serializadores. `ProductSerializer` anida la categoría completa (`id`, `name`, `description`), así que **una sola petición** a `/api/products/` ya trae todo lo que necesita la tarjeta del producto. Para escribir, el cliente solo manda `category_id`.
- El filtro `?category=<id>`, que se resuelve en el servidor.
- Servir las imágenes subidas desde `/media/` mientras se desarrolla.

**Cliente (React).** Solo muestra e interactúa; no tiene datos escritos a mano.

- `services/apiClient.js` es el único archivo que importa Axios. La URL base sale de `VITE_API_URL` y está configurada en un solo sitio. Un interceptor convierte los errores del servidor en mensajes legibles.
- `productService` y `categoryService` tienen `list`, `get`, `create`, `update` y `remove`. Ningún componente ni página llama a Axios directamente: todo pasa por estos servicios (se puede comprobar con `grep -r axios frontend/src`, que solo aparece en `apiClient.js`).
- Los hooks `useProducts` y `useCategories` cargan los datos con el servicio dentro de `useEffect` y manejan los tres estados de la petición: cargando, error y éxito.
- Las categorías del filtro y del desplegable del formulario se piden a la API.
- Al crear o editar se vuelve al catálogo con `navigate`, y al eliminar se actualiza el estado local, así que los cambios se ven sin recargar la página.

## API

Base: `http://127.0.0.1:8000/api/`

| Método | Endpoint | Qué hace |
|---|---|---|
| GET | `/api/products/` | Lista los productos con la categoría anidada |
| GET | `/api/products/?category=<id>` | Lista los productos de una categoría |
| GET | `/api/products/<id>/` | Devuelve un producto |
| POST | `/api/products/` | Crea un producto (multipart, con imagen) |
| PUT / PATCH | `/api/products/<id>/` | Modifica un producto |
| DELETE | `/api/products/<id>/` | Elimina un producto |
| GET | `/api/categories/` | Lista las categorías con su número de productos |
| GET | `/api/categories/<id>/` | Devuelve una categoría |
| POST | `/api/categories/` | Crea una categoría |
| PUT / PATCH | `/api/categories/<id>/` | Modifica una categoría |
| DELETE | `/api/categories/<id>/` | Elimina una categoría (responde 409 si todavía tiene productos) |

Ejemplo de respuesta de `GET /api/products/`:

```json
{
  "id": 1,
  "name": "Laptop Air 13",
  "description": "Ultraligera, 16 GB de RAM y SSD de 512 GB.",
  "price": "3299.90",
  "stock": 12,
  "image": "http://127.0.0.1:8000/media/products/laptop-air-13.png",
  "category": {
    "id": 1,
    "name": "Laptops",
    "description": "Equipos portátiles para estudio, oficina y juegos."
  },
  "created_at": "2026-11-27T22:16:00-05:00",
  "updated_at": "2026-11-27T22:16:00-05:00"
}
```

## Diagrama del catálogo

```mermaid
erDiagram
    CATEGORY ||--o{ PRODUCT : contiene
    CATEGORY {
        int id PK
        string name
        text description
        datetime created_at
    }
    PRODUCT {
        int id PK
        int category_id FK
        string name
        text description
        decimal price
        int stock
        image image
        datetime created_at
        datetime updated_at
    }
```

## Cómo levantar el proyecto (Windows)

Requisitos: Python 3.12 o superior, Node.js 20.19 o superior (o 22.12+) y Git.

### 1. Backend

```bash
cd backend
py -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
```

Abre `.env` y cambia `DJANGO_SECRET_KEY` por una cadena larga cualquiera. Luego:

```bash
python manage.py migrate
python manage.py seed_catalog
python manage.py createsuperuser
python manage.py runserver
```

`seed_catalog` registra 3 categorías y 9 productos con imagen. Si quieres empezar de cero, usa `python manage.py seed_catalog --reset`.

- API: http://127.0.0.1:8000/api/
- Admin: http://127.0.0.1:8000/admin/

### 2. Frontend (en otra terminal)

```bash
cd frontend
copy .env.example .env
npm install
npm run dev
```

La tienda abre en http://localhost:5173

### 3. Pruebas del backend

```bash
cd backend
python manage.py test catalog
```

Hay cuatro pruebas: la categoría anidada en el listado, el filtro por categoría, el crear/editar/eliminar de un producto y el conteo de productos por categoría.

## Observaciones

- `settings.py` no tiene credenciales: la clave secreta, el modo debug, los hosts y los orígenes de CORS se leen del `.env`. Ese archivo está en `.gitignore`, igual que `db.sqlite3`, `media/`, `venv/` y `node_modules/`.
- La categoría usa `on_delete=PROTECT`, así que no se puede borrar una categoría que todavía tiene productos. La API responde con 409 en ese caso.
- La imagen del producto es opcional al crear desde la web. Si no se sube ninguna, la tarjeta muestra "Sin imagen".
- Los nombres de código, variables y modelos están en inglés; los textos de la interfaz, en español.
- En desarrollo React corre en `StrictMode`, por eso en la pestaña Network cada petición aparece dos veces. En producción no pasa.
