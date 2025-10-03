from django.db import models
from django.conf import settings
from django.core.exceptions import ValidationError


class Rating(models.Model):
	student = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="ratings_given")
	mentor = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="ratings_received")
	score = models.PositiveSmallIntegerField()
	review = models.TextField(blank=True)
	created_at = models.DateTimeField(auto_now_add=True)
	updated_at = models.DateTimeField(auto_now=True)

	class Meta:
		unique_together = ("student", "mentor")

	def clean(self):
		from accounts.models import User
		if self.student_id == self.mentor_id:
			raise ValidationError("Cannot rate yourself")
		if not User.objects.filter(id=self.student_id, account_type=User.AccountType.STUDENT_PAID).exists():
			raise ValidationError("Only paid students can rate")
		if not User.objects.filter(id=self.mentor_id).exists():
			raise ValidationError("Mentor not found")
		if self.score < 1 or self.score > 5:
			raise ValidationError("Score must be 1-5")


from django.db.models.signals import post_save, post_delete
from django.dispatch import receiver


@receiver([post_save, post_delete], sender=Rating)
def update_mentor_rating(sender, instance: Rating, **kwargs):
	from profiles.models import MentorProfile
	mentor_profile = MentorProfile.objects.filter(user_id=instance.mentor_id).first()
	if not mentor_profile:
		return
	qs = Rating.objects.filter(mentor_id=instance.mentor_id)
	agg = qs.aggregate(avg=models.Avg('score'), cnt=models.Count('id'))
	mentor_profile.rating_average = float(agg['avg'] or 0.0)
	mentor_profile.rating_count = int(agg['cnt'] or 0)
	mentor_profile.save(update_fields=["rating_average", "rating_count"])
