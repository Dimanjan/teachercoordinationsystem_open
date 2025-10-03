from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    class AccountType(models.TextChoices):
        STUDENT_FREE = "student_free", "Student (Free)"
        STUDENT_PAID = "student_paid", "Student (Paid)"
        MENTOR_FREE = "mentor_free", "Mentor (Free)"
        MENTOR_VERIFIED_MENTOR = "mentor_verified", "Mentor (Verified)"
        MENTOR_VERIFIED_TUTOR = "tutor_verified", "Tutor (Verified)"

    account_type = models.CharField(
        max_length=32,
        choices=AccountType.choices,
        default=AccountType.STUDENT_FREE,
    )

    is_verified_mentor = models.BooleanField(default=False)

    # Convenience booleans/properties
    @property
    def is_student(self) -> bool:
        return self.account_type in {
            self.AccountType.STUDENT_FREE,
            self.AccountType.STUDENT_PAID,
        }

    @property
    def is_paid_student(self) -> bool:
        return self.account_type == self.AccountType.STUDENT_PAID

    @property
    def is_mentor(self) -> bool:
        return self.account_type in {
            self.AccountType.MENTOR_FREE,
            self.AccountType.MENTOR_VERIFIED_MENTOR,
            self.AccountType.MENTOR_VERIFIED_TUTOR,
        }

    @property
    def is_verified(self) -> bool:
        return self.account_type in {
            self.AccountType.MENTOR_VERIFIED_MENTOR,
            self.AccountType.MENTOR_VERIFIED_TUTOR,
        }
