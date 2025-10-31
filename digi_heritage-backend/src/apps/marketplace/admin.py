# products/admin.py
from django.contrib import admin
from .models import Product, ProductImage, Tag

# 1. Register the new Tag model so it appears in the admin
@admin.register(Tag)
class TagAdmin(admin.ModelAdmin):
    search_fields = ('name',)

class ProductImageInline(admin.TabularInline):
    model = ProductImage
    extra = 1

@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    inlines = [ProductImageInline]
    list_display = ('title', 'price', 'is_featured', 'created_at')
    list_filter = ('is_featured', 'tags')
    search_fields = ('title', 'description')
    prepopulated_fields = {'slug': ('title',)}
    
    # 2. Use filter_horizontal for a much better ManyToMany UX
    filter_horizontal = ('tags',)