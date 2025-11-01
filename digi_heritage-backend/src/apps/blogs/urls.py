from django.urls import path
from .views import (
    BlogPostListCreateView, BlogPostDetailView,
    BlogLikeToggleView, BlogCommentCreateView
)

urlpatterns = [
    path('posts/', BlogPostListCreateView.as_view(), name='blog-list'),
    path('posts/<uuid:pk>/', BlogPostDetailView.as_view(), name='blog-detail'),
    path('posts/<uuid:pk>/like/', BlogLikeToggleView.as_view(), name='blog-like'),
    path('posts/<uuid:pk>/comment/', BlogCommentCreateView.as_view(), name='blog-comment'),
]
