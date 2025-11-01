from rest_framework import serializers
from drf_spectacular.utils import extend_schema_field
from drf_spectacular.types import OpenApiTypes
from .models import BlogPost, BlogLike, BlogComment, Tag


class BlogCommentSerializer(serializers.ModelSerializer):
    user = serializers.StringRelatedField(read_only=True)
    username = serializers.CharField(source='user.username', read_only=True)

    class Meta:
        model = BlogComment
        fields = ['id', 'user', 'username', 'content', 'created_at']


class TagsSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tag
        fields = ['id', 'name']


class BlogPostSerializer(serializers.ModelSerializer):
    author = serializers.StringRelatedField(read_only=True)
    category_name = serializers.CharField(source='category.name', read_only=True)
    comments = BlogCommentSerializer(many=True, read_only=True)
    likes_count = serializers.IntegerField(read_only=True)
    liked_by_me = serializers.SerializerMethodField()

    # New field: accepts tag names to create or associate
    tag_names = serializers.ListField(
        child=serializers.CharField(max_length=50),
        write_only=True,
        required=False
    )
    tags = TagsSerializer(many=True, read_only=True)

    class Meta:
        model = BlogPost
        fields = [
            'id', 'author', 'category', 'category_name',
            'title', 'content', 'thumbnail',
            'likes_count', 'liked_by_me', 'comments',
            'tags', 'tag_names', 'created_at'
        ]

    def create(self, validated_data):
        tag_names = validated_data.pop('tag_names', [])
        request = self.context.get('request')
        validated_data['author'] = request.user
        blog_post = super().create(validated_data)

        # Create or associate tags
        tags = []
        for name in tag_names:
            tag_obj, _ = Tag.objects.get_or_create(name=name.strip())
            tags.append(tag_obj)
        if tags:
            blog_post.tags.set(tags)

        return blog_post

    @extend_schema_field(OpenApiTypes.BOOL)
    def get_liked_by_me(self, obj):
        request = self.context.get('request')
        user = getattr(request, 'user', None)
        if not user or not user.is_authenticated:
            return False
        return BlogLike.objects.filter(user=user, post=obj).exists()
