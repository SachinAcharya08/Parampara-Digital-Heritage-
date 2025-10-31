from rest_framework import serializers
from .models import BlogPost, BlogLike, BlogComment


class BlogCommentSerializer(serializers.ModelSerializer):
    user = serializers.StringRelatedField(read_only=True)

    class Meta:
        model = BlogComment
        fields = ['id', 'user', 'content', 'created_at']


class BlogPostSerializer(serializers.ModelSerializer):
    author = serializers.StringRelatedField(read_only=True)
    category_name = serializers.CharField(source='category.name', read_only=True)
    comments = BlogCommentSerializer(many=True, read_only=True)
    likes_count = serializers.IntegerField(read_only=True)

    class Meta:
        model = BlogPost
        fields = [
            'id', 'author', 'category', 'category_name',
            'title', 'content', 'thumbnail',
            'likes_count', 'comments', 'created_at'
        ]

    def create(self, validated_data):
        request = self.context.get('request')
        validated_data['author'] = request.user
        return super().create(validated_data)
