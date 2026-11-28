from django.contrib import admin
from django.db.models import Count
from django.utils.html import format_html

from .models import Category, Product


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ("name", "description", "product_count", "created_at")
    search_fields = ("name", "description")
    list_filter = ("created_at",)

    def get_queryset(self, request):
        return super().get_queryset(request).annotate(total_products=Count("products"))

    @admin.display(description="products", ordering="total_products")
    def product_count(self, obj):
        return obj.total_products


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ("thumbnail", "name", "category", "price", "stock", "updated_at")
    list_display_links = ("thumbnail", "name")
    list_filter = ("category", "created_at")
    list_editable = ("price", "stock")
    search_fields = ("name", "description", "category__name")
    list_select_related = ("category",)

    @admin.display(description="image")
    def thumbnail(self, obj):
        if obj.image:
            return format_html('<img src="{}" style="height:40px;border-radius:4px" />', obj.image.url)
        return "-"
