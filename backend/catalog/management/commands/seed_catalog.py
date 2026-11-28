from decimal import Decimal
from pathlib import Path

from django.core.files import File
from django.core.management.base import BaseCommand
from django.utils.text import slugify

from catalog.models import Category, Product

SEED_IMAGES_DIR = Path(__file__).resolve().parents[2] / "seed_images"

CATEGORIES = [
    {
        "name": "Laptops",
        "description": "Equipos portátiles para estudio, oficina y juegos.",
        "products": [
            ("Laptop Air 13", "Ultraligera, 16 GB de RAM y SSD de 512 GB.", "3299.90", 12),
            ("Laptop Pro 14", "Pantalla 2.8K, 32 GB de RAM y batería de 14 horas.", "5499.00", 6),
            ("Laptop Gamer 15", "Tarjeta gráfica dedicada y pantalla de 165 Hz.", "6199.50", 4),
        ],
    },
    {
        "name": "Smartphones",
        "description": "Teléfonos inteligentes de gama media y alta.",
        "products": [
            ("Smartphone Lite", "Pantalla de 6.5 pulgadas y 128 GB de almacenamiento.", "899.00", 25),
            ("Smartphone X10", "Cámara triple de 50 MP y carga rápida de 67 W.", "1899.90", 15),
            ("Smartphone Max", "Pantalla AMOLED de 6.8 pulgadas y 512 GB.", "3799.00", 8),
        ],
    },
    {
        "name": "Accesorios",
        "description": "Periféricos y complementos para tus equipos.",
        "products": [
            ("Audífonos inalámbricos", "Cancelación de ruido y 30 horas de batería.", "349.90", 40),
            ("Mouse ergonómico", "Inalámbrico, 6 botones y sensor de 4000 DPI.", "129.00", 60),
            ("Teclado mecánico", "Switches rojos, retroiluminación RGB y formato TKL.", "289.50", 30),
        ],
    },
]


class Command(BaseCommand):
    help = "Loads 3 categories and 9 products with images into the catalog."

    def add_arguments(self, parser):
        parser.add_argument("--reset", action="store_true", help="Delete the current catalog first.")

    def handle(self, *args, **options):
        if options["reset"]:
            Product.objects.all().delete()
            Category.objects.all().delete()

        created = 0
        for data in CATEGORIES:
            category, _ = Category.objects.get_or_create(
                name=data["name"], defaults={"description": data["description"]}
            )
            for name, description, price, stock in data["products"]:
                if Product.objects.filter(name=name).exists():
                    continue
                product = Product(
                    category=category,
                    name=name,
                    description=description,
                    price=Decimal(price),
                    stock=stock,
                )
                file_name = f"{slugify(name)}.png"
                image_path = SEED_IMAGES_DIR / file_name
                if image_path.exists():
                    with image_path.open("rb") as image_file:
                        product.image.save(file_name, File(image_file), save=False)
                product.save()
                created += 1

        self.stdout.write(self.style.SUCCESS(f"Catalog ready: {created} new products."))
