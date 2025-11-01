from django.contrib import admin
from .models import BlogPost, BlogLike, BlogComment, Tag


# ----------------------------
# Tag Admin
# ----------------------------
@admin.register(Tag)
class TagAdmin(admin.ModelAdmin):
    list_display = ('name', 'created_at', 'updated_at')
    search_fields = ('name',)
    ordering = ('name',)


# ----------------------------
# BlogPost Admin
# ----------------------------
@admin.register(BlogPost)
class BlogPostAdmin(admin.ModelAdmin):
    list_display = ('title', 'category', 'author', 'likes_count', 'created_at', 'updated_at')
    list_filter = ('category', 'author', 'tags', 'created_at')
    search_fields = ('title', 'content', 'author__username', 'category__name', 'tags__name')
    readonly_fields = ('likes_count', 'created_at', 'updated_at')
    filter_horizontal = ('tags',)  # ✅ makes tag selection UI easier
    ordering = ('-created_at',)


# ----------------------------
# BlogLike Admin
# ----------------------------
@admin.register(BlogLike)
class BlogLikeAdmin(admin.ModelAdmin):
    list_display = ('user', 'post', 'created_at')
    search_fields = ('user__username', 'post__title')
    readonly_fields = ('created_at',)
    ordering = ('-created_at',)


# ----------------------------
# BlogComment Admin
# ----------------------------
@admin.register(BlogComment)
class BlogCommentAdmin(admin.ModelAdmin):
    list_display = ('user', 'post', 'short_content', 'created_at')
    search_fields = ('user__username', 'post__title', 'content')
    readonly_fields = ('created_at',)
    ordering = ('-created_at',)

    def short_content(self, obj):
        """Show shortened comment text in admin list"""
        return (obj.content[:50] + "...") if len(obj.content) > 50 else obj.content
    short_content.short_description = "Comment"
