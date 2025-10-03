from django.contrib import admin
from .models import Routine


@admin.register(Routine)
class RoutineAdmin(admin.ModelAdmin):
	list_display = ("subject", "start_time", "end_time", "tutor", "selection_mode")
	list_filter = ("selection_mode", "subject")
	search_fields = ("subject", "tutor__username", "tutor__email")
