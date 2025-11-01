# src/apps/marketplace/views.py
from rest_framework import generics
from .models import Product
from .serializers import ProductSerializer
from .permissions import IsAdminUserOrReadOnly


class ProductListCreateView(generics.ListAPIView):
    """List products and allow creation (POST) for authorized users."""
    queryset = Product.objects.all().prefetch_related('images', 'tags').order_by('-created_at')
    serializer_class = ProductSerializer
    # permission_classes = [IsAdminUserOrReadOnly]

    def get_queryset(self):
        queryset = super().get_queryset()
        tag_param = self.request.query_params.get('tag')
        if tag_param:
            queryset = queryset.filter(tags__name__in=[tag_param])
        return queryset


# class ProductDetailView(generics.RetrieveUpdateDestroyAPIView):
#     """Retrieve, update or delete a single product by id."""
#     queryset = Product.objects.all().prefetch_related('images', 'tags')
#     serializer_class = ProductSerializer
#     permission_classes = [IsAdminUserOrReadOnly]
#     lookup_field = 'id'