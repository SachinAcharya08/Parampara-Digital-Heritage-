import django_filters
from .models import HeritageSite, HeritageSequence

class HeritageSiteFilter(django_filters.FilterSet):
    province = django_filters.NumberFilter(field_name='province__id')
    category = django_filters.NumberFilter(field_name='category__id')
    current_condition = django_filters.CharFilter(field_name='current_condition')

    class Meta:
        model = HeritageSite
        fields = ['province', 'category', 'current_condition']

class HeritageSequenceFilter(django_filters.FilterSet):
    site = django_filters.NumberFilter(field_name='site__id')
    date_info = django_filters.CharFilter(field_name='date_info', lookup_expr='icontains')

    class Meta:
        model = HeritageSequence
        fields = ['site', 'date_info']
