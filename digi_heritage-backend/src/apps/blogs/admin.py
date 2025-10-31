from django.contrib import admin
from .models import BlogPost, BlogLike, BlogComment
# Register your models here.

admin.site.register(BlogLike)
admin.site.register(BlogComment)
admin.site.register(BlogPost)