# src/apps/event/models.py

from django.db import models
from django.utils.text import slugify

class Event(models.Model):
    """
    Model to store event listings.
    """
    CATEGORY_CHOICES = [
        ('upcoming', 'Upcoming Event'),
        ('nepal', 'Event of Nepal'),
    ]

    title = models.CharField(max_length=200)
    slug = models.SlugField(max_length=220, unique=True, blank=True)
    short_description = models.CharField(max_length=400)
    description = models.TextField()
    date = models.DateField()
    location = models.CharField(max_length=255)
    
    # Using JSONField for simplicity with tags. Requires PostgreSQL or modern SQLite/MySQL.
    tags = models.JSONField(default=list, blank=True, help_text="A JSON list of tags, e.g., [\"art\", \"history\"]")
    
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default='nepal')
    is_upcoming = models.BooleanField(default=False, help_text="Set to True if this is a featured upcoming event.")
    
    image = models.ImageField(upload_to='events/images/', help_text="Cover image for the event.")
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-date'] # Order by date descending by default

    def __str__(self):
        return self.title

    def save(self, *args, **kwargs):
        # Auto-generate slug from title if it's not set
        if not self.slug:
            self.slug = slugify(self.title)
        
        # Ensure is_upcoming aligns with category for consistency
        if self.category == 'upcoming':
            self.is_upcoming = True
        else:
            self.is_upcoming = False
            
        super().save(*args, **kwargs)