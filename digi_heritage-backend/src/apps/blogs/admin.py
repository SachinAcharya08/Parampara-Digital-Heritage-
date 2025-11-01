from django.contrib import admin
from .models import BlogPost, BlogLike, BlogComment

# ----------------------------
# BlogPost Admin
# ----------------------------
@admin.register(BlogPost)
class BlogPostAdmin(admin.ModelAdmin):
    list_display = ('title', 'category', 'author', 'likes_count', 'created_at', 'updated_at')
    list_filter = ('category', 'author', 'created_at')
    search_fields = ('title', 'content', 'author__username', 'category__name')
    readonly_fields = ('likes_count', 'created_at', 'updated_at')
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
    list_display = ('user', 'post', 'content', 'created_at')
    search_fields = ('user__username', 'post__title', 'content')
    readonly_fields = ('created_at',)
    ordering = ('-created_at',)
