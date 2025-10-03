from django.db import models
from django.conf import settings


class Routine(models.Model):
	subject = models.CharField(max_length=128)
	start_time = models.DateTimeField()
	end_time = models.DateTimeField()
	tutor = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.PROTECT, related_name="routines")

	class SelectionMode(models.TextChoices):
		ADMIN = "admin", "Admin"
		VOTE = "vote", "Student Votes"

	selection_mode = models.CharField(max_length=16, choices=SelectionMode.choices, default=SelectionMode.ADMIN)

	class Meta:
		ordering = ["start_time"]
