from django.urls import path
from .views import (
    ProvinceListView, ProvinceDetailView,
    CategoryListView, CategoryDetailView,
    HeritageSiteListView, HeritageSiteDetailView,
    HeritageSequenceListView, HeritageSequenceDetailView,
    CategoryDetailListView
)

urlpatterns = [
    # -----------------------------
    # Province Endpoints
    # -----------------------------
    path('provinces/', ProvinceListView.as_view(), name='province-list'),
    path('provinces/<int:pk>/', ProvinceDetailView.as_view(), name='province-detail'),

    # -----------------------------
    # Category Endpoints
    # -----------------------------
    path('categories/detail/', CategoryDetailListView.as_view(), name='category-detail-list'),
    path('categories/', CategoryListView.as_view(), name='category-list'),
    path('categories/<int:pk>/', CategoryDetailView.as_view(), name='category-detail'),

    # -----------------------------
    # Heritage Site Endpoints
    # -----------------------------
    path('sites/', HeritageSiteListView.as_view(), name='heritage-site-list'),
    path('sites/<uuid:pk>/', HeritageSiteDetailView.as_view(), name='heritage-site-detail'),

    # -----------------------------
    # Heritage Sequence Endpoints
    # -----------------------------
    path('sequences/', HeritageSequenceListView.as_view(), name='heritage-sequence-list'),
    path('sequences/<int:pk>/', HeritageSequenceDetailView.as_view(), name='heritage-sequence-detail'),
]
