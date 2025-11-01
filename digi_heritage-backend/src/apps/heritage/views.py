from rest_framework import generics
from django.db.models import Min, Max
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import OrderingFilter, SearchFilter
from .models import (
    Province, HeritageCategory, HeritageSite, Monument,
    HeritageSequence, HeritageImage
)
from .serializers import (
    ProvinceSerializer, CategorySerializer,
    HeritageSiteSerializer, MonumentSerializer,
    HeritageSequenceSerializer, HeritageImageSerializer,
    CategoryDetailSerializers
)
from .filters import (
    HeritageSiteFilter, HeritageSequenceFilter, HeritageImageFilter
)

# -----------------------------
# Province Views
# -----------------------------
class ProvinceListView(generics.ListAPIView):
    queryset = Province.objects.prefetch_related(
        'sites__category',
        'sites__images',
        'sites__tags',
        'monuments__category',
        'monuments__images',
        'monuments__tags'
    ).all()
    serializer_class = ProvinceSerializer


class ProvinceDetailView(generics.RetrieveAPIView):
    queryset = Province.objects.prefetch_related(
        'sites__category',
        'sites__images',
        'sites__tags',
        'monuments__category',
        'monuments__images',
        'monuments__tags'
    ).all()
    serializer_class = ProvinceSerializer


# -----------------------------
# Category Views
# -----------------------------
class CategoryDetailListView(generics.ListAPIView):
    serializer_class = CategoryDetailSerializers
    queryset = HeritageCategory.objects.all()


class CategoryListView(generics.ListAPIView):
    queryset = HeritageCategory.objects.prefetch_related(
        'sites__province',
        'sites__images',
        'sites__tags',
        'monuments__province',
        'monuments__images',
        'monuments__tags'
    ).all()
    serializer_class = CategorySerializer


class CategoryDetailView(generics.RetrieveAPIView):
    queryset = HeritageCategory.objects.prefetch_related(
        'sites__province',
        'sites__images',
        'sites__tags',
        'monuments__province',
        'monuments__images',
        'monuments__tags'
    ).all()
    serializer_class = CategorySerializer


# -----------------------------
# HeritageSite Views
# -----------------------------
class HeritageSiteListView(generics.ListAPIView):
    serializer_class = HeritageSiteSerializer
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    filterset_class = HeritageSiteFilter
    search_fields = ['name', 'description', 'tags__name']
    ordering_fields = ['name', 'province__name', 'category__name', 'earliest_image_date', 'latest_image_date']

    def get_queryset(self):
        qs = HeritageSite.objects.select_related('province', 'category').prefetch_related(
            'images', 'sequences', 'tags'
        ).annotate(
            earliest_image_date=Min('images__date_start'),
            latest_image_date=Max('images__date_end')
        )
        return qs


class HeritageSiteDetailView(generics.RetrieveAPIView):
    queryset = HeritageSite.objects.select_related('province', 'category').prefetch_related(
        'images', 'sequences', 'tags'
    )
    serializer_class = HeritageSiteSerializer


# -----------------------------
# Monument Views
# -----------------------------
class MonumentListView(generics.ListAPIView):
    serializer_class = MonumentSerializer
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    filterset_class = HeritageSiteFilter  # reuse filter logic
    search_fields = ['name', 'description', 'tags__name']
    ordering_fields = ['name', 'province__name', 'category__name', 'earliest_image_date', 'latest_image_date']

    def get_queryset(self):
        qs = Monument.objects.select_related('province', 'category').prefetch_related(
            'images', 'sequences', 'tags'
        ).annotate(
            earliest_image_date=Min('images__date_start'),
            latest_image_date=Max('images__date_end')
        )
        return qs


class MonumentDetailView(generics.RetrieveAPIView):
    queryset = Monument.objects.select_related('province', 'category').prefetch_related(
        'images', 'sequences', 'tags'
    )
    serializer_class = MonumentSerializer


# -----------------------------
# Heritage Sequence Views
# -----------------------------
class HeritageSequenceListView(generics.ListAPIView):
    queryset = HeritageSequence.objects.select_related(
        'heritage_site', 'heritage_site__province', 'heritage_site__category',
        'monument', 'monument__province', 'monument__category'
    ).prefetch_related(
        'heritage_site__images', 'heritage_site__tags',
        'monument__images', 'monument__tags'
    )
    serializer_class = HeritageSequenceSerializer
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    filterset_class = HeritageSequenceFilter
    search_fields = ['title', 'details', 'heritage_site__tags__name', 'monument__tags__name']
    ordering_fields = ['date_start', 'date_end', 'title']


class HeritageSequenceDetailView(generics.RetrieveAPIView):
    queryset = HeritageSequence.objects.select_related(
        'heritage_site', 'heritage_site__province', 'heritage_site__category',
        'monument', 'monument__province', 'monument__category'
    ).prefetch_related(
        'heritage_site__images', 'heritage_site__tags',
        'monument__images', 'monument__tags'
    )
    serializer_class = HeritageSequenceSerializer


# -----------------------------
# Heritage Image Views
# -----------------------------
class HeritageImageListView(generics.ListAPIView):
    """
    Supports filtering by timeline, phase, and tags:
    ?from_date=1800-01-01&to_date=1900-12-31&phase=Restoration&tags=Culture
    """
    queryset = HeritageImage.objects.select_related('heritage_site', 'monument').prefetch_related(
        'heritage_site__tags', 'monument__tags'
    )
    serializer_class = HeritageImageSerializer
    filter_backends = [DjangoFilterBackend, OrderingFilter, SearchFilter]
    filterset_class = HeritageImageFilter
    search_fields = ['description', 'timeline_info', 'phase', 'heritage_site__tags__name', 'monument__tags__name']
    ordering_fields = ['date_start', 'date_end', 'created_at']


class HeritageImageDetailView(generics.RetrieveAPIView):
    queryset = HeritageImage.objects.select_related('heritage_site', 'monument').prefetch_related(
        'heritage_site__tags', 'monument__tags'
    )
    serializer_class = HeritageImageSerializer
