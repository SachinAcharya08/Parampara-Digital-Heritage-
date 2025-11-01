# src/apps/event/views.py

from rest_framework import generics, filters
from .models import Event
from .serializers import EventSerializer
from .permissions import IsAdminUserOrReadOnly


class EventListCreateView(generics.ListCreateAPIView):
    """List events and allow creation (POST) for authorized users."""
    serializer_class = EventSerializer
    permission_classes = [IsAdminUserOrReadOnly]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['title', 'tags', 'location']
    ordering_fields = ['date']

    def get_queryset(self):
        queryset = Event.objects.all()
        category = self.request.query_params.get('category')
        if category is not None:
            queryset = queryset.filter(category=category)
        return queryset


class EventDetailView(generics.RetrieveUpdateDestroyAPIView):
    """Retrieve, update or delete a single event by pk."""
    queryset = Event.objects.all()
    serializer_class = EventSerializer
    permission_classes = [IsAdminUserOrReadOnly]