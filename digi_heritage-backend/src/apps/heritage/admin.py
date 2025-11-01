from django.contrib import admin
from django.utils.html import format_html
from .models import Province, HeritageCategory, HeritageSite, Monument, HeritageImage, HeritageSequence, Tag


# ----------------------------
# Inline for Images (Sites & Monuments)
# ----------------------------
class HeritageImageInline(admin.TabularInline):
    model = HeritageImage
    extra = 1
    fields = ('image_preview', 'image', 'description', 'timeline_info', 'phase', 'date_start', 'date_end', 'created_at')
    readonly_fields = ('created_at', 'image_preview')

    def image_preview(self, obj):
        if obj.image:
            return format_html('<img src="{}" width="100" style="border-radius:8px;" />', obj.image.url)
        return "No Image"
    image_preview.short_description = "Preview"


# ----------------------------
# Inline for Sequences (Sites & Monuments)
# ----------------------------
class HeritageSequenceInline(admin.StackedInline):
    model = HeritageSequence
    extra = 1
    fields = ('title', 'date_start', 'date_end', 'details', 'created_at', 'updated_at')
    readonly_fields = ('created_at', 'updated_at')
    classes = ('collapse',)


# ----------------------------
# Heritage Site Admin
# ----------------------------
@admin.register(HeritageSite)
class HeritageSiteAdmin(admin.ModelAdmin):
    list_display = ('thumbnail_display', 'name', 'province', 'category', 'current_condition', 'tag_list', 'created_at')
    list_filter = ('province', 'category', 'current_condition', 'created_at', 'tags')
    search_fields = ('name', 'description', 'tags__name')
    autocomplete_fields = ('province', 'category', 'tags')
    date_hierarchy = 'created_at'
    inlines = [HeritageImageInline, HeritageSequenceInline]

    def tag_list(self, obj):
        return ", ".join([tag.name for tag in obj.tags.all()])
    tag_list.short_description = "Tags"

    def thumbnail_display(self, obj):
        """Display the first related image thumbnail."""
        return format_html(obj.thumbnail)
    thumbnail_display.short_description = "Thumbnail"
    thumbnail_display.allow_tags = True


# ----------------------------
# Monument Admin
# ----------------------------
@admin.register(Monument)
class MonumentAdmin(admin.ModelAdmin):
    list_display = ('thumbnail_display', 'name', 'province', 'category', 'current_condition', 'tag_list', 'created_at')
    list_filter = ('province', 'category', 'current_condition', 'created_at', 'tags')
    search_fields = ('name', 'description', 'tags__name')
    autocomplete_fields = ('province', 'category', 'tags')
    date_hierarchy = 'created_at'
    inlines = [HeritageImageInline, HeritageSequenceInline]

    def tag_list(self, obj):
        return ", ".join([tag.name for tag in obj.tags.all()])
    tag_list.short_description = "Tags"

    def thumbnail_display(self, obj):
        """Display the first related image thumbnail."""
        return format_html(obj.thumbnail)
    thumbnail_display.short_description = "Thumbnail"
    thumbnail_display.allow_tags = True


# ----------------------------
# Province Admin
# ----------------------------
@admin.register(Province)
class ProvinceAdmin(admin.ModelAdmin):
    list_display = ('name', 'code')
    search_fields = ('name', 'code')


# ----------------------------
# Heritage Category Admin
# ----------------------------
@admin.register(HeritageCategory)
class HeritageCategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'main_type')
    list_filter = ('main_type',)
    search_fields = ('name', 'main_type')


# ----------------------------
# Heritage Image Admin (Standalone)
# ----------------------------
@admin.register(HeritageImage)
class HeritageImageAdmin(admin.ModelAdmin):
    list_display = ('thumbnail', 'heritage_site', 'monument', 'phase', 'timeline_info', 'date_range', 'created_at')
    list_filter = ('heritage_site', 'monument', 'phase', 'created_at')
    search_fields = ('description', 'timeline_info', 'phase')
    readonly_fields = ('thumbnail', 'created_at')
    date_hierarchy = 'created_at'

    def thumbnail(self, obj):
        if obj.image:
            return format_html('<img src="{}" width="60" style="border-radius:6px;" />', obj.image.url)
        return "No Image"
    thumbnail.short_description = "Preview"

    def date_range(self, obj):
        if obj.date_start and obj.date_end:
            return f"{obj.date_start} → {obj.date_end}"
        elif obj.date_start:
            return str(obj.date_start)
        return "N/A"
    date_range.short_description = "Timeline"


# ----------------------------
# Heritage Sequence Admin (Standalone)
# ----------------------------
@admin.register(HeritageSequence)
class HeritageSequenceAdmin(admin.ModelAdmin):
    list_display = ('title', 'heritage_site', 'monument', 'date_range', 'created_at')
    list_filter = ('heritage_site', 'monument', 'created_at')
    search_fields = ('title', 'details')
    date_hierarchy = 'created_at'
    readonly_fields = ('created_at', 'updated_at')

    def date_range(self, obj):
        if obj.date_start and obj.date_end:
            return f"{obj.date_start} → {obj.date_end}"
        elif obj.date_start:
            return str(obj.date_start)
        return "N/A"
    date_range.short_description = "Timeline"


# ----------------------------
# Tag Admin
# ----------------------------
@admin.register(Tag)
class TagAdmin(admin.ModelAdmin):
    list_display = ('name',)
    search_fields = ('name',)
