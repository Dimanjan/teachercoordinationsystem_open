from django.contrib import admin
from .models import Vote


@admin.register(Vote)
class VoteAdmin(admin.ModelAdmin):
	list_display = ("routine", "student", "candidate_tutor", "created_at")
	search_fields = ("student__username", "candidate_tutor__username", "routine__subject")
