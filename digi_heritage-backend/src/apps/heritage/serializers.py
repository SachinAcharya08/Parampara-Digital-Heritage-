from rest_framework import serializers
from .models import (
    Province, HeritageCategory, HeritageSite, Monument,
    HeritageImage, HeritageSequence, Tag
)


# -----------------------------
# Tag Serializer
# -----------------------------
class TagSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tag
        fields = ['id', 'name', 'slug']


# -----------------------------
# Image Serializer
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
    tags = TagSerializer(many=True, read_only=True)
    thumbnail = serializers.SerializerMethodField()

    class Meta:
        model = HeritageSite
        fields = [
            'id', 'name', 'category_name', 'province_name',
            'district', 'embed_link', 'description',
            'latitude', 'longitude', 'current_condition',
            'images', 'tags', 'thumbnail'
        ]

    def get_thumbnail(self, obj):
        if obj.thumbnail:
            return obj.thumbnail
        return None


# -----------------------------
# Monument Nested Serializer
# -----------------------------
class MonumentNestedSerializer(serializers.ModelSerializer):
    images = HeritageImageSerializer(many=True, read_only=True)
    category_name = serializers.CharField(source='category.name', read_only=True)
    province_name = serializers.CharField(source='province.name', read_only=True)
    tags = TagSerializer(many=True, read_only=True)
    thumbnail = serializers.SerializerMethodField()

    class Meta:
        model = Monument
        fields = [
            'id', 'name', 'category_name', 'province_name',
            'district', 'description',
            'latitude', 'longitude', 'current_condition',
            'images', 'tags', 'thumbnail'
        ]

    def get_thumbnail(self, obj):
        if obj.thumbnail:
            return obj.thumbnail
        return None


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
        model = HeritageCategory
        fields = '__all__'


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
    tags = TagSerializer(many=True, read_only=True)
    tag_ids = serializers.PrimaryKeyRelatedField(
        queryset=Tag.objects.all(), many=True, write_only=True, required=False, source='tags'
    )
    province_id = serializers.PrimaryKeyRelatedField(
        queryset=Province.objects.all(), source='province', write_only=True
    )
    category_id = serializers.PrimaryKeyRelatedField(
        queryset=HeritageCategory.objects.all(), source='category', write_only=True
    )
    thumbnail = serializers.SerializerMethodField()

    def get_images(self, obj):
        images_qs = obj.images.order_by('date_start')
        return HeritageImageSerializer(images_qs, many=True).data

    def get_thumbnail(self, obj):
        if obj.thumbnail:
            return obj.thumbnail
        return None

    class Meta:
        model = HeritageSite
        fields = [
            'id', 'name',
            'province', 'province_id',
            'category', 'category_id', 'embed_link',
            'description', 'latitude', 'longitude',
            'current_condition', 'images',
            'tags', 'tag_ids', 'thumbnail'
        ]

    def create(self, validated_data):
        tags = validated_data.pop('tags', [])
        site = HeritageSite.objects.create(**validated_data)
        if tags:
            site.tags.set(tags)
        return site

    def update(self, instance, validated_data):
        tags = validated_data.pop('tags', None)
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        if tags is not None:
            instance.tags.set(tags)
        return instance


# -----------------------------
# Monument Serializer
# -----------------------------
class MonumentSerializer(serializers.ModelSerializer):
    province = ProvinceSerializer(read_only=True)
    category = CategorySerializer(read_only=True)
    images = HeritageImageSerializer(many=True, read_only=True)
    tags = TagSerializer(many=True, read_only=True)
    tag_ids = serializers.PrimaryKeyRelatedField(
        queryset=Tag.objects.all(), many=True, write_only=True, required=False, source='tags'
    )
    province_id = serializers.PrimaryKeyRelatedField(
        queryset=Province.objects.all(), source='province', write_only=True
    )
    category_id = serializers.PrimaryKeyRelatedField(
        queryset=HeritageCategory.objects.all(), source='category', write_only=True
    )
    thumbnail = serializers.SerializerMethodField()

    def get_thumbnail(self, obj):
        if obj.thumbnail:
            return obj.thumbnail
        return None

    class Meta:
        model = Monument
        fields = [
            'id', 'name',
            'province', 'province_id',
            'category', 'category_id',
            'description', 'latitude', 'longitude',
            'current_condition', 'images',
            'tags', 'tag_ids', 'thumbnail'
        ]

    def create(self, validated_data):
        tags = validated_data.pop('tags', [])
        monument = Monument.objects.create(**validated_data)
        if tags:
            monument.tags.set(tags)
        return monument

    def update(self, instance, validated_data):
        tags = validated_data.pop('tags', None)
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        if tags is not None:
            instance.tags.set(tags)
        return instance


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
