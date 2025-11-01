# src/apps/marketplace/serializers.py
from rest_framework import serializers
from .models import Product, ProductImage, Tag
from drf_spectacular.utils import extend_schema_field
from drf_spectacular.types import OpenApiTypes

class ProductSerializer(serializers.ModelSerializer):
    tags = serializers.SlugRelatedField(
        many=True,
        queryset=Tag.objects.all(),
        slug_field='name'
    )
    images = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = [
            'id', 'title', 'slug', 'short_description', 'description', 
            'price', 'currency','contact_number', 'images', 'tags', 'is_featured', 
            'created_at', 'dimensions', 'material', 'origin_community'
        ]
        read_only_fields = ['slug', 'created_at']

    def get_images(self, obj):
        request = self.context.get('request')
        image_urls = [img.image.url for img in obj.images.all()]
        if request:
            return [request.build_absolute_uri(url) for url in image_urls]
        return image_urls

    def _handle_tags(self, product_instance, tags_data):
        product_instance.tags.clear()
        for tag_name in tags_data:
            tag, _ = Tag.objects.get_or_create(name=tag_name)
            product_instance.tags.add(tag)

    def create(self, validated_data):
        tags_data = validated_data.pop('tags', [])
        product = Product.objects.create(**validated_data)
        self._handle_tags(product, tags_data)
        return product

    def update(self, instance, validated_data):
        tags_data = validated_data.pop('tags', [])
        instance = super().update(instance, validated_data)
        self._handle_tags(instance, tags_data)
        return instance