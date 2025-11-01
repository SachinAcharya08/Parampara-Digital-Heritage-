import django_filters
from .models import HeritageSite, HeritageSequence, HeritageImage


class HeritageSiteFilter(django_filters.FilterSet):
    from_date = django_filters.DateFilter(field_name='sequences__date_start', lookup_expr='gte')
    to_date = django_filters.DateFilter(field_name='sequences__date_end', lookup_expr='lte')
    province = django_filters.CharFilter(field_name='province__name', lookup_expr='icontains')
    category = django_filters.CharFilter(field_name='category__name', lookup_expr='icontains')
    district = django_filters.CharFilter(field_name='district', lookup_expr='icontains')
    tags = django_filters.CharFilter(field_name='tags__name', lookup_expr='icontains')

    class Meta:
        model = HeritageSite
        fields = ['province', 'category', 'district', 'tags', 'from_date', 'to_date']


class HeritageSequenceFilter(django_filters.FilterSet):
    from_date = django_filters.DateFilter(field_name='date_start', lookup_expr='gte')
    to_date = django_filters.DateFilter(field_name='date_end', lookup_expr='lte')
    phase = django_filters.CharFilter(field_name='phase', lookup_expr='icontains')
    tags = django_filters.CharFilter(field_name='tags__name', lookup_expr='icontains')

    class Meta:
        model = HeritageSequence
        fields = ['from_date', 'to_date', 'phase', 'tags']


class HeritageImageFilter(django_filters.FilterSet):
    from_date = django_filters.DateFilter(field_name='date_start', lookup_expr='gte')
    to_date = django_filters.DateFilter(field_name='date_end', lookup_expr='lte')
    phase = django_filters.CharFilter(field_name='phase', lookup_expr='icontains')
    tags = django_filters.CharFilter(field_name='tags__name', lookup_expr='icontains')

    class Meta:
        model = HeritageImage
        fields = ['from_date', 'to_date', 'phase', 'tags']
