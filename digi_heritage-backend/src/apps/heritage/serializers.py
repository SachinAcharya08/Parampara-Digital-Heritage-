from rest_framework import serializers
from .models import Province, HeritageCategory, HeritageSite, HeritageSequence

class ProvinceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Province
        fields = ['id', 'name', 'code']

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = HeritageCategory
        fields = ['id', 'main_type', 'name']

class HeritageSiteSerializer(serializers.ModelSerializer):
    province = ProvinceSerializer(read_only=True)
    category = CategorySerializer(read_only=True)
    province_id = serializers.PrimaryKeyRelatedField(
        queryset=Province.objects.all(), source='province', write_only=True
    )
    category_id = serializers.PrimaryKeyRelatedField(
        queryset=HeritageCategory.objects.all(), source='category', write_only=True
    )

    class Meta:
        model = HeritageSite
        fields = [
            'id', 'name', 'province', 'province_id', 'category', 'category_id',
            'description', 'latitude', 'longitude', 'current_condition'
        ]

class HeritageSequenceSerializer(serializers.ModelSerializer):
    site = HeritageSiteSerializer(read_only=True)
    site_id = serializers.PrimaryKeyRelatedField(
        queryset=HeritageSite.objects.all(), source='site', write_only=True
    )

    class Meta:
        model = HeritageSequence
        fields = ['id', 'site', 'site_id', 'title', 'date_info', 'details']
