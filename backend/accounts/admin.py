from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as DjangoUserAdmin
from .models import User


@admin.register(User)
class UserAdmin(DjangoUserAdmin):
	fieldsets = DjangoUserAdmin.fieldsets + (
		("Account", {"fields": ("account_type", "is_verified_mentor")}),
	)
	list_display = (
		"username",
		"email",
		"first_name",
		"last_name",
		"account_type",
		"is_verified_mentor",
		"is_staff",
	)
