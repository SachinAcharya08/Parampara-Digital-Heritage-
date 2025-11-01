from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator
from src.apps.common.models import BaseModel


# ----------------------------
# Province
# ----------------------------
class Province(models.Model):
    id = models.PositiveIntegerField(primary_key=True, unique=True, verbose_name="Province ID")
    name = models.CharField(max_length=100, unique=True, verbose_name="Province Name")
    code = models.CharField(max_length=10, unique=True, verbose_name="Province Code")

    def __str__(self):
        return self.name

    class Meta:
        verbose_name = "Province"
        verbose_name_plural = "Provinces"
        ordering = ['code']


# ----------------------------
# Heritage Category
# ----------------------------
class HeritageCategory(models.Model):
    TYPE_CHOICES = [
        ('C', 'Cultural Heritage'),
        ('N', 'Natural Heritage'),
        ('M', 'Mixed Heritage'),
    ]

    main_type = models.CharField(max_length=1, choices=TYPE_CHOICES, default='C', verbose_name="Main Type")
    name = models.CharField(max_length=150, unique=True, verbose_name="Category Name")

    def __str__(self):
        return f"{self.get_main_type_display()} - {self.name}"

    class Meta:
        verbose_name = "Category"
        verbose_name_plural = "Categories"
        ordering = ['main_type', 'name']


# ----------------------------
# Tag Model
# ----------------------------
class Tag(models.Model):
    name = models.CharField(max_length=100, unique=True, verbose_name="Tag Name")
    slug = models.SlugField(max_length=120, unique=True)

    def __str__(self):
        return self.name

    class Meta:
        verbose_name = "Tag"
        verbose_name_plural = "Tags"
        ordering = ['name']


# ----------------------------
# Heritage Site
# ----------------------------
class HeritageSite(BaseModel):
    CONDITION_CHOICES = [
        ('E', 'Excellent'),
        ('G', 'Good'),
        ('P', 'Poor (Major Restoration Needed)'),
        ('R', 'Ruins'),
    ]

    name = models.CharField(max_length=255, verbose_name="Site Name")
    image = models.ImageField(upload_to='heritage_site_images/', blank=True, null=True)
    province = models.ForeignKey(Province, on_delete=models.PROTECT, related_name='sites', verbose_name="Province")
    district = models.CharField(max_length=100, verbose_name="District", default="null")
    category = models.ForeignKey(HeritageCategory, on_delete=models.PROTECT, related_name='sites', verbose_name="Category")
    description = models.TextField(verbose_name="Detailed Description")
    embed_link = models.TextField(default="0")
    latitude = models.DecimalField(max_digits=9, decimal_places=6, validators=[MinValueValidator(-90), MaxValueValidator(90)])
    longitude = models.DecimalField(max_digits=9, decimal_places=6, validators=[MinValueValidator(-180), MaxValueValidator(180)])
    current_condition = models.CharField(max_length=1, choices=CONDITION_CHOICES, default='G')
    tags = models.ManyToManyField(Tag, blank=True, related_name='heritage_sites', verbose_name="Tags")

    def __str__(self):
        return f"{self.name} ({self.province.name})"

    @property
    def thumbnail(self):
        """Return HTML snippet for first related image as a thumbnail."""
        first_image = self.images.first()
        if first_image and first_image.image:
            return f'<img src="{first_image.image.url}" width="100" style="border-radius:6px;" />'
        return "No Image"

    class Meta:
        verbose_name = "Heritage Site"
        verbose_name_plural = "Heritage Sites"
        ordering = ['province', 'category', 'name']
        unique_together = ('name', 'province')


# ----------------------------
# Monument
# ----------------------------
class Monument(BaseModel):
    CONDITION_CHOICES = HeritageSite.CONDITION_CHOICES

    name = models.CharField(max_length=255, verbose_name="Monument Name")
    province = models.ForeignKey(Province, on_delete=models.PROTECT, related_name='monuments')
    district = models.CharField(max_length=100, verbose_name="District", default="null")
    category = models.ForeignKey(HeritageCategory, on_delete=models.PROTECT, related_name='monuments')
    description = models.TextField()
    latitude = models.DecimalField(max_digits=9, decimal_places=6, validators=[MinValueValidator(-90), MaxValueValidator(90)])
    longitude = models.DecimalField(max_digits=9, decimal_places=6, validators=[MinValueValidator(-180), MaxValueValidator(180)])
    current_condition = models.CharField(max_length=1, choices=CONDITION_CHOICES, default='G')
    tags = models.ManyToManyField(Tag, blank=True, related_name='monuments', verbose_name="Tags")

    def __str__(self):
        return f"{self.name} ({self.province.name})"

    @property
    def thumbnail(self):
        """Return HTML snippet for first related image as a thumbnail."""
        first_image = self.images.first()
        if first_image and first_image.image:
            return f'<img src="{first_image.image.url}" width="100" style="border-radius:6px;" />'
        return "No Image"

    class Meta:
        verbose_name = "Monument"
        verbose_name_plural = "Monuments"
        ordering = ['province', 'category', 'name']
        unique_together = ('name', 'province')


# ----------------------------
# Heritage / Monument Image
# ----------------------------
class HeritageImage(BaseModel):
    heritage_site = models.ForeignKey(HeritageSite, on_delete=models.CASCADE, related_name='images', blank=True, null=True)
    monument = models.ForeignKey(Monument, on_delete=models.CASCADE, related_name='images', blank=True, null=True)
    image = models.ImageField(upload_to='heritage_images/')
    description = models.TextField(blank=True, null=True)
    timeline_info = models.CharField(max_length=100, blank=True, null=True, help_text="e.g., 'Restoration 1995' or 'Phase 2'")
    phase = models.CharField(max_length=100, blank=True, null=True, help_text="e.g., 'Pre-restoration', 'Post-restoration'")
    date_start = models.DateField(blank=True, null=True, verbose_name="Start Date (optional)")
    date_end = models.DateField(blank=True, null=True, verbose_name="End Date (optional)")
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        target = self.heritage_site or self.monument
        return f"{target.name} - {self.timeline_info or 'Image'}"

    class Meta:
        verbose_name = "Heritage/Monument Image"
        verbose_name_plural = "Heritage/Monument Images"
        ordering = ['date_start', 'timeline_info']


# ----------------------------
# Heritage Sequence
# ----------------------------
class HeritageSequence(BaseModel):
    heritage_site = models.ForeignKey(HeritageSite, on_delete=models.CASCADE, related_name='sequences', blank=True, null=True)
    monument = models.ForeignKey(Monument, on_delete=models.CASCADE, related_name='sequences', blank=True, null=True)
    title = models.CharField(max_length=200)
    date_start = models.DateField(blank=True, null=True, verbose_name="Start Date")
    date_end = models.DateField(blank=True, null=True, verbose_name="End Date")
    details = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        target = self.heritage_site or self.monument
        return f"{target.name} - {self.title}"

    class Meta:
        verbose_name = "Heritage/Monument Sequence"
        verbose_name_plural = "Heritage/Monument Sequences"
        ordering = ['date_start', 'title']
