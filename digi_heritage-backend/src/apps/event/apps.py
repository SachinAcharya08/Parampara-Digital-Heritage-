from django.apps import AppConfig


class EventConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    # Use the full Python path for the app config name so Django registers
    # the app correctly when referenced from INSTALLED_APPS.
    name = 'src.apps.event'
