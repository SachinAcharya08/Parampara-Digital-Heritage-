from django.urls import path
from .views import (
    ProvinceListCreateView, ProvinceRetrieveUpdateView,
    CategoryListCreateView, CategoryRetrieveUpdateView,
    HeritageSiteListCreateView, HeritageSiteRetrieveUpdateView,
    HeritageSequenceListCreateView, HeritageSequenceRetrieveUpdateView
)

urlpatterns = [
    path('provinces/', ProvinceListCreateView.as_view(), name='province-list'),
    path('provinces/<int:pk>/', ProvinceRetrieveUpdateView.as_view(), name='province-detail'),

    path('categories/', CategoryListCreateView.as_view(), name='category-list'),
    # path('categories/<int:pk>/', CategoryRetrieveUpdateView.as_view(), name='category-detail'),

    path('sites/', HeritageSiteListCreateView.as_view(), name='heritage-site-list'),
    # path('sites/<int:pk>/', HeritageSiteRetrieveUpdateView.as_view(), name='heritage-site-detail'),

    path('sequences/', HeritageSequenceListCreateView.as_view(), name='heritage-sequence-list'),
    path('sequences/<int:pk>/', HeritageSequenceRetrieveUpdateView.as_view(), name='heritage-sequence-detail'),
]
