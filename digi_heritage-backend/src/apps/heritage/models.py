from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator
import uuid
from src.apps.common.models import BaseModel


class Province(models.Model):
    name = models.CharField(max_length=100, unique=True, verbose_name="Province Name")
    code = models.CharField(max_length=10, unique=True, verbose_name="Province Code")

    def __str__(self):
        return self.name

    class Meta:
        verbose_name = "Province"
        verbose_name_plural = "Provinces"
        ordering = ['code']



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



class HeritageSite(BaseModel):

    
    CONDITION_CHOICES = [
        ('E', 'Excellent'),
        ('G', 'Good'),
        ('P', 'Poor (Major Restoration Needed)'),
        ('R', 'Ruins'),
    ]

    name = models.CharField(max_length=255, verbose_name="Site Name")


    province = models.ForeignKey(
        Province, 
        on_delete=models.PROTECT, 
        related_name='sites',
        verbose_name="Province"
    )
    
    category = models.ForeignKey(
        HeritageCategory, 
        on_delete=models.PROTECT, 
        related_name='sites',
        verbose_name="Category"
    )

    description = models.TextField(verbose_name="Detailed Description")


    latitude = models.DecimalField(
        max_digits=9, 
        decimal_places=6, 
        validators=[MinValueValidator(-90), MaxValueValidator(90)],
        verbose_name="Latitude"
    )
    longitude = models.DecimalField(
        max_digits=9, 
        decimal_places=6, 
        validators=[MinValueValidator(-180), MaxValueValidator(180)],
        verbose_name="Longitude"
    )
    
    current_condition = models.CharField(
        max_length=1, 
        choices=CONDITION_CHOICES, 
        default='G', 
        verbose_name="Current Condition"
    )
    
    def __str__(self):
        return f"{self.name} ({self.province.name})"

    class Meta:
        verbose_name = "Heritage Site"
        verbose_name_plural = "Heritage Sites"
        ordering = ['province', 'category', 'name']
        unique_together = ('name', 'province')



class HeritageSequence(models.Model):

    site = models.ForeignKey(
        HeritageSite, 
        on_delete=models.CASCADE, 
        related_name='sequences',
        verbose_name="Related Heritage Site"
    )
    title = models.CharField(max_length=200, verbose_name="Sequence/Event Title")
    date_info = models.CharField(
        max_length=100, 
        blank=True, 
        null=True, 
        verbose_name="Historical Date/Era",
        help_text="e.g., 'Construction Phase (1850)', 'Restoration (1995)'"
    )
    details = models.TextField(verbose_name="Sequence Details")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.site.name} - {self.title}"

    class Meta:
        verbose_name = "Heritage Sequence"
        verbose_name_plural = "Heritage Sequences"
        ordering = ['site', 'date_info', 'title']
