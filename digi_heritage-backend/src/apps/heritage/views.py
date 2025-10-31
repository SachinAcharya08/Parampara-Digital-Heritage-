from rest_framework import generics
from django_filters.rest_framework import DjangoFilterBackend
from .models import Province, HeritageCategory, HeritageSite, HeritageSequence
from .serializers import (
    ProvinceSerializer, CategorySerializer,
    HeritageSiteSerializer, HeritageSequenceSerializer
)
from .filters import HeritageSiteFilter, HeritageSequenceFilter

# Province Views
class ProvinceListCreateView(generics.ListAPIView):
    queryset = Province.objects.all()
    serializer_class = ProvinceSerializer

class ProvinceRetrieveUpdateView(generics.RetrieveAPIView):
    queryset = Province.objects.all()
    serializer_class = ProvinceSerializer

# Category Views
class CategoryListCreateView(generics.ListAPIView):
    queryset = HeritageCategory.objects.all()
    serializer_class = CategorySerializer

class CategoryRetrieveUpdateView(generics.RetrieveAPIView):
    queryset = HeritageCategory.objects.all()
    serializer_class = CategorySerializer

# HeritageSite Views
class HeritageSiteListCreateView(generics.ListAPIView):
    queryset = HeritageSite.objects.all()
    serializer_class = HeritageSiteSerializer
    filter_backends = [DjangoFilterBackend]
    filterset_class = HeritageSiteFilter

class HeritageSiteRetrieveUpdateView(generics.RetrieveAPIView):
    queryset = HeritageSite.objects.all()
    serializer_class = HeritageSiteSerializer


class HeritageSequenceListCreateView(generics.ListAPIView):
    queryset = HeritageSequence.objects.all()
    serializer_class = HeritageSequenceSerializer
    filter_backends = [DjangoFilterBackend]
    filterset_class = HeritageSequenceFilter

class HeritageSequenceRetrieveUpdateView(generics.RetrieveAPIView):
    queryset = HeritageSequence.objects.all()
    serializer_class = HeritageSequenceSerializer
