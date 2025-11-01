from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.db.models import Q

from src.apps.blogs.models import BlogPost
from src.apps.heritage.models import HeritageSite
from src.apps.marketplace.models import Product

from src.apps.blogs.serializers import BlogPostSerializer
from src.apps.heritage.serializers import HeritageSiteSerializer
from src.apps.marketplace.serializers import ProductSerializer


class UnifiedSearchView(APIView):

    def get(self, request):
        tags_param = request.GET.get('tags')
        tag_list = [t.strip() for t in tags_param.split(',')] if tags_param else []

        # Build Q filter for tags
        tag_filter = Q()
        for t in tag_list:
            tag_filter |= Q(tags__name__iexact=t)

        # Fetch queryset
        heritage_sites_qs = HeritageSite.objects.filter(tag_filter).distinct()
        blog_posts_qs = BlogPost.objects.filter(tag_filter).distinct()
        products_qs = Product.objects.filter(tag_filter).distinct()

        # Serialize
        heritage_sites_data = HeritageSiteSerializer(heritage_sites_qs, many=True).data
        blog_posts_data = BlogPostSerializer(blog_posts_qs, many=True).data
        products_data = ProductSerializer(products_qs, many=True).data

        # Combine results
        data = {
            'heritage_sites': heritage_sites_data,
            'blog_posts': blog_posts_data,
            'products': products_data,
        }

        return Response(data, status=status.HTTP_200_OK)
