# src/apps/event/serializers.py

from rest_framework import serializers
from .models import Event


class EventSerializer(serializers.ModelSerializer):
    """Serializer for Event that returns an absolute image URL when a request
    is available (so frontend can directly consume it).
    """
    image = serializers.SerializerMethodField()

    class Meta:
        model = Event
        fields = [
            'id',
            'title',
            'slug',
            'short_description',
            'description',
            'date',
            'location',
            'tags',
            'category',
            'is_upcoming',
            'image',
            'created_at',
            'updated_at',
        ]
        read_only_fields = ['slug']  # Slug is generated automatically

    def get_image(self, obj):
        # Return absolute URI when request is in context, else return relative path
        if not obj.image:
            return None
        request = self.context.get('request')
        url = obj.image.url
        if request:
            return request.build_absolute_uri(url)
        return url