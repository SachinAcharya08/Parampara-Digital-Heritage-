from rest_framework import generics, permissions, status
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from .models import BlogPost, BlogLike, BlogComment
from .serializers import BlogPostSerializer, BlogCommentSerializer


class BlogPostListCreateView(generics.ListCreateAPIView):
    queryset = BlogPost.objects.filter(status="active").select_related('category', 'author')
    serializer_class = BlogPostSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def perform_create(self, serializer):
        serializer.save(author=self.request.user)


class BlogPostDetailView(generics.RetrieveAPIView):
    queryset = BlogPost.objects.all()
    serializer_class = BlogPostSerializer


class BlogLikeToggleView(generics.GenericAPIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, pk):
        post = get_object_or_404(BlogPost, pk=pk)
        like, created = BlogLike.objects.get_or_create(user=request.user, post=post)
        if not created:
            like.delete()
            post.likes_count = post.likes.count()
            post.save(update_fields=['likes_count'])
            return Response({'message': 'Unliked'}, status=status.HTTP_200_OK)
        post.likes_count = post.likes.count()
        post.save(update_fields=['likes_count'])
        return Response({'message': 'Liked'}, status=status.HTTP_201_CREATED)


class BlogCommentCreateView(generics.CreateAPIView):
    serializer_class = BlogCommentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        post_id = self.kwargs.get('pk')
        post = get_object_or_404(BlogPost, pk=post_id)
        serializer.save(user=self.request.user, post=post)
