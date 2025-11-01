from rest_framework import serializers
from .models import (
    Province, HeritageCategory, HeritageSite, Monument,
    HeritageImage, HeritageSequence
)

# -----------------------------
# Image Serializer (works for both Heritage Sites & Monuments)
# -----------------------------
class HeritageImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = HeritageImage
        fields = [
            'id', 'image', 'description',
            'timeline_info', 'phase',
            'date_start', 'date_end', 'created_at'
        ]


# -----------------------------
# Heritage Site Nested Serializer
# -----------------------------
class HeritageSiteNestedSerializer(serializers.ModelSerializer):
    images = HeritageImageSerializer(many=True, read_only=True)
    category_name = serializers.CharField(source='category.name', read_only=True)
    province_name = serializers.CharField(source='province.name', read_only=True)

    class Meta:
        model = HeritageSite
        fields = [
            'id', 'name', 'category_name', 'province_name',
            'district','embed_link',
            'description', 'latitude', 'longitude',
            'current_condition', 'images'
        ]


# -----------------------------
# Monument Nested Serializer
# -----------------------------
class MonumentNestedSerializer(serializers.ModelSerializer):
    images = HeritageImageSerializer(many=True, read_only=True)
    category_name = serializers.CharField(source='category.name', read_only=True)
    province_name = serializers.CharField(source='province.name', read_only=True)

    class Meta:
        model = Monument
        fields = [
            'id', 'name', 'category_name', 'province_name',
            'district',
            'description', 'latitude', 'longitude',
            'current_condition', 'images'
        ]


# -----------------------------
# Province Serializer
# -----------------------------
class ProvinceSerializer(serializers.ModelSerializer):
    sites = HeritageSiteNestedSerializer(many=True, read_only=True)
    monuments = MonumentNestedSerializer(many=True, read_only=True)

    class Meta:
        model = Province
        fields = ['id', 'name', 'code', 'sites', 'monuments']


# -----------------------------
# Category Serializer
# -----------------------------
class CategoryDetailSerializers(serializers.ModelSerializer):
    class Meta:
        model=HeritageCategory
        fields='__all__'
        
class CategorySerializer(serializers.ModelSerializer):
    sites = HeritageSiteNestedSerializer(many=True, read_only=True)
    monuments = MonumentNestedSerializer(many=True, read_only=True)

    class Meta:
        model = HeritageCategory
        fields = ['id', 'main_type', 'name', 'sites', 'monuments']


# -----------------------------
# Heritage Site Serializer
# -----------------------------
class HeritageSiteSerializer(serializers.ModelSerializer):
    province = ProvinceSerializer(read_only=True)
    category = CategorySerializer(read_only=True)
    images = serializers.SerializerMethodField()
    province_id = serializers.PrimaryKeyRelatedField(
        queryset=Province.objects.all(), source='province', write_only=True
    )
    category_id = serializers.PrimaryKeyRelatedField(
        queryset=HeritageCategory.objects.all(), source='category', write_only=True
    )

    def get_images(self, obj):
        images_qs = obj.images.order_by('date_start')
        return HeritageImageSerializer(images_qs, many=True).data

    class Meta:
        model = HeritageSite
        fields = [
            'id', 'name',
            'province', 'province_id',
            'category', 'category_id','embed_link',
            'description', 'latitude', 'longitude',
            'current_condition', 'images'
        ]


# -----------------------------
# Monument Serializer
# -----------------------------
class MonumentSerializer(serializers.ModelSerializer):
    province = ProvinceSerializer(read_only=True)
    category = CategorySerializer(read_only=True)
    images = HeritageImageSerializer(many=True, read_only=True)
    province_id = serializers.PrimaryKeyRelatedField(
        queryset=Province.objects.all(), source='province', write_only=True
    )
    category_id = serializers.PrimaryKeyRelatedField(
        queryset=HeritageCategory.objects.all(), source='category', write_only=True
    )

    class Meta:
        model = Monument
        fields = [
            'id', 'name',
            'province', 'province_id',
            'category', 'category_id',
            'description', 'latitude', 'longitude',
            'current_condition', 'images'
        ]


# -----------------------------
# Heritage/Monument Sequence Serializer
# -----------------------------
class HeritageSequenceSerializer(serializers.ModelSerializer):
    heritage_site = HeritageSiteSerializer(read_only=True)
    monument = MonumentSerializer(read_only=True)
    heritage_site_id = serializers.PrimaryKeyRelatedField(
        queryset=HeritageSite.objects.all(),
        source='heritage_site',
        write_only=True,
        required=False
    )
    monument_id = serializers.PrimaryKeyRelatedField(
        queryset=Monument.objects.all(),
        source='monument',
        write_only=True,
        required=False
    )

    class Meta:
        model = HeritageSequence
        fields = [
            'id', 'heritage_site', 'heritage_site_id',
            'monument', 'monument_id',
            'title', 'details',
            'date_start', 'date_end', 'created_at', 'updated_at'
        ]
