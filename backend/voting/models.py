from django.db import models
from django.conf import settings
from routines.models import Routine


class Vote(models.Model):
	routine = models.ForeignKey(Routine, on_delete=models.CASCADE, related_name="votes")
	student = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="votes")
	candidate_tutor = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="candidate_votes")
	created_at = models.DateTimeField(auto_now_add=True)

	class Meta:
		unique_together = ("routine", "student")
