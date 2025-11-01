from django.db import models
from django.conf import settings
from src.apps.common.models import BaseModel
from src.apps.heritage.models import HeritageCategory


class Tag(BaseModel):
    """Tag model for categorizing blog posts"""
    name = models.CharField(max_length=50, unique=True)

    class Meta:
        verbose_name = "Tag"
        verbose_name_plural = "Tags"
        ordering = ['name']

    def __str__(self):
        return self.name


class BlogPost(BaseModel):

    author = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="blog_posts",
        verbose_name="Author"
    )
    category = models.ForeignKey(
        HeritageCategory,
        on_delete=models.CASCADE,
        related_name="blog_posts",
        verbose_name="Heritage Category"
    )
    title = models.CharField(max_length=200, verbose_name="Blog Title")
    content = models.TextField(verbose_name="Blog Content")
    thumbnail = models.ImageField(upload_to='blog_thumbnails/', blank=True, null=True)
    likes_count = models.PositiveIntegerField(default=0, editable=False)
    tags = models.ManyToManyField(
        Tag,
        blank=True,
        related_name="blog_posts",
        verbose_name="Tags"
    )

    def __str__(self):
        return f"{self.title} ({self.category.name})"

    class Meta:
        verbose_name = "Blog Post"
        verbose_name_plural = "Blog Posts"
        ordering = ['-created_at']


class BlogLike(BaseModel):
    """Like model for blog posts"""
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="blog_likes"
    )
    post = models.ForeignKey(
        BlogPost,
        on_delete=models.CASCADE,
        related_name="likes"
    )

    class Meta:
        unique_together = ('user', 'post')
        verbose_name = "Blog Like"
        verbose_name_plural = "Blog Likes"

    def __str__(self):
        return f"{self.user} liked {self.post}"


class BlogComment(BaseModel):
    """Comment system for blog posts"""
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="blog_comments"
    )
    post = models.ForeignKey(
        BlogPost,
        on_delete=models.CASCADE,
        related_name="comments"
    )
    content = models.TextField(verbose_name="Comment Text")

    def __str__(self):
        return f"Comment by {self.user} on {self.post.title}"

    class Meta:
        ordering = ['-created_at']
        verbose_name = "Blog Comment"
        verbose_name_plural = "Blog Comments"
