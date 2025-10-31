from django.contrib import admin
from .models import HeritageCategory, HeritageSequence, HeritageSite, Province
# Register your models here.

admin.site.register(HeritageCategory)
admin.site.register(HeritageSequence)
admin.site.register(HeritageSite)
admin.site.register(Province)
