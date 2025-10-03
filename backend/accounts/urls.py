"""
URL configuration for accounts app
"""
from django.urls import path
from . import views

urlpatterns = [
    # Authentication
    path('register/', views.UserRegistrationView.as_view(), name='user-register'),
    path('login/', views.login_view, name='user-login'),
    path('logout/', views.logout_view, name='user-logout'),
    
    # User management
    path('profile/', views.UserProfileView.as_view(), name='user-profile'),
    path('update/', views.UserUpdateView.as_view(), name='user-update'),
    path('change-password/', views.change_password_view, name='change-password'),
    path('stats/', views.user_stats_view, name='user-stats'),
    
    # User listing
    path('users/', views.UserListView.as_view(), name='user-list'),
]

