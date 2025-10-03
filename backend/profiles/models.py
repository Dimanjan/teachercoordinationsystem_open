from django.db import models
from django.conf import settings


def avatar_upload_to(instance, filename):
	return f"avatars/{instance.user_id}/{filename}"


class BaseProfile(models.Model):
	user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="%(class)s")
	avatar = models.ImageField(upload_to=avatar_upload_to, null=True, blank=True)
	bio = models.TextField(blank=True)

	class Meta:
		abstract = True


class StudentProfile(BaseProfile):
	grade_level = models.CharField(max_length=64, blank=True)


class MentorProfile(BaseProfile):
	subjects = models.CharField(max_length=256, blank=True)
	rating_average = models.FloatField(default=0.0)
	rating_count = models.PositiveIntegerField(default=0)
