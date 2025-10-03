from django.contrib import admin
from .models import StudentProfile, MentorProfile


@admin.register(StudentProfile)
class StudentProfileAdmin(admin.ModelAdmin):
	list_display = ("user", "grade_level")
	search_fields = ("user__username", "user__email")


@admin.register(MentorProfile)
class MentorProfileAdmin(admin.ModelAdmin):
	list_display = ("user", "subjects", "rating_average", "rating_count")
	search_fields = ("user__username", "user__email", "subjects")
