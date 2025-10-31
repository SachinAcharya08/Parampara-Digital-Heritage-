from django.urls import path
from .views import (
    BlogPostListCreateView, BlogPostDetailView,
    BlogLikeToggleView, BlogCommentCreateView
)

urlpatterns = [
    path('posts/', BlogPostListCreateView.as_view(), name='blog-list'),
    path('posts/<int:pk>/', BlogPostDetailView.as_view(), name='blog-detail'),
    path('posts/<int:pk>/like/', BlogLikeToggleView.as_view(), name='blog-like'),
    path('posts/<int:pk>/comment/', BlogCommentCreateView.as_view(), name='blog-comment'),
]
