from rest_framework import generics, permissions, status
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from .models import BlogPost, BlogLike, BlogComment, Tag
from .serializers import BlogPostSerializer, BlogCommentSerializer, TagsSerializer
from django.db.models import Q


# -----------------------------
# List & Create Blog Posts
# -----------------------------
class BlogPostListCreateView(generics.ListCreateAPIView):
    serializer_class = BlogPostSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def get_queryset(self):
        queryset = BlogPost.objects.filter(status="active").select_related('category', 'author').prefetch_related('tags')

        # ----------------------------
        # Filtering logic
        # ----------------------------
        tag = self.request.query_params.get('tag')
        category = self.request.query_params.get('category')
        search = self.request.query_params.get('search')

        if tag:
            queryset = queryset.filter(tags__name__icontains=tag)
        if category:
            queryset = queryset.filter(category__id=category)
        if search:
            queryset = queryset.filter(Q(title__icontains=search) | Q(content__icontains=search))

        return queryset.distinct()

    def perform_create(self, serializer):
        """
        Handles creation of blog posts with new or existing tags.
        """
        tag_names = self.request.data.get('tag_names', [])
        blog_post = serializer.save(author=self.request.user)

        # Create or associate tags
        tags = []
        for name in tag_names:
            tag_obj, _ = Tag.objects.get_or_create(name=name.strip())
            tags.append(tag_obj)
        if tags:
            blog_post.tags.set(tags)


# -----------------------------
# Retrieve single blog post
# -----------------------------
class BlogPostDetailView(generics.RetrieveAPIView):
    queryset = BlogPost.objects.all().select_related('category', 'author').prefetch_related('tags')
    serializer_class = BlogPostSerializer


# -----------------------------
# Toggle Like/Unlike
# -----------------------------
class BlogLikeToggleView(generics.GenericAPIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, pk):
        post = get_object_or_404(BlogPost, pk=pk)
        like, created = BlogLike.objects.get_or_create(user=request.user, post=post)

        if not created:
            like.delete()
        post.likes_count = post.likes.count()
        post.save(update_fields=['likes_count'])

        return Response({'message': 'Liked' if created else 'Unliked'}, status=status.HTTP_200_OK if not created else status.HTTP_201_CREATED)


# -----------------------------
# Create Blog Comment
# -----------------------------
class BlogCommentCreateView(generics.CreateAPIView):
    serializer_class = BlogCommentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        post_id = self.kwargs.get('pk')
        post = get_object_or_404(BlogPost, pk=post_id)
        serializer.save(user=self.request.user, post=post)
