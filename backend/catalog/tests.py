from decimal import Decimal

from django.test import TestCase
from rest_framework.test import APIClient

from .models import Category, Product


class CatalogApiTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.laptops = Category.objects.create(name="Laptops", description="Portable computers")
        self.phones = Category.objects.create(name="Smartphones", description="Mobile phones")
        Product.objects.create(category=self.laptops, name="Laptop Air", price=Decimal("3000"), stock=5)
        Product.objects.create(category=self.phones, name="Phone Lite", price=Decimal("900"), stock=10)

    def test_product_list_includes_nested_category(self):
        response = self.client.get("/api/products/")
        self.assertEqual(response.status_code, 200)
        first = response.json()[0]
        self.assertEqual(first["category"]["name"], "Laptops")
        self.assertEqual(first["category"]["description"], "Portable computers")

    def test_filter_by_category(self):
        response = self.client.get(f"/api/products/?category={self.phones.id}")
        names = [item["name"] for item in response.json()]
        self.assertEqual(names, ["Phone Lite"])

    def test_create_update_delete_product(self):
        payload = {"name": "Mouse", "price": "50.00", "stock": 3, "category_id": self.laptops.id}
        created = self.client.post("/api/products/", payload, format="json")
        self.assertEqual(created.status_code, 201)
        product_id = created.json()["id"]

        updated = self.client.patch(f"/api/products/{product_id}/", {"stock": 7}, format="json")
        self.assertEqual(updated.json()["stock"], 7)

        deleted = self.client.delete(f"/api/products/{product_id}/")
        self.assertEqual(deleted.status_code, 204)
        self.assertFalse(Product.objects.filter(id=product_id).exists())

    def test_categories_endpoint(self):
        response = self.client.get("/api/categories/")
        self.assertEqual(len(response.json()), 2)
        self.assertEqual(response.json()[0]["product_count"], 1)
