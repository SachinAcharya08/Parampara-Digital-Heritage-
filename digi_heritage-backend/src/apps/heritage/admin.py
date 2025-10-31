from django.contrib import admin
from .models import Category, HeritageSequence, HeritageSite, Province
# Register your models here.

admin.site.register(Category)
admin.site.register(HeritageSequence)
admin.site.register(HeritageSite)
admin.site.register(Province)
