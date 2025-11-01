# src/apps/event/admin.py

from django.contrib import admin
from .models import Event

@admin.register(Event)
class EventAdmin(admin.ModelAdmin):
    list_display = ('title', 'category', 'date', 'location', 'is_upcoming')
    list_filter = ('category', 'date', 'is_upcoming')
    search_fields = ('title', 'description', 'location')
    prepopulated_fields = {'slug': ('title',)} # Auto-fills slug in admin