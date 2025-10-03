from django.contrib import admin
from .models import Rating


@admin.register(Rating)
class RatingAdmin(admin.ModelAdmin):
	list_display = ("student", "mentor", "score", "created_at")
	list_filter = ("score",)
	search_fields = ("student__username", "mentor__username")
