"""
URL configuration for profiles app
"""
from django.urls import path
from . import views

urlpatterns = [
    # Profile management
    path('student/', views.StudentProfileView.as_view(), name='student-profile'),
    path('mentor/', views.MentorProfileView.as_view(), name='mentor-profile'),
    path('student/create/', views.StudentProfileCreateView.as_view(), name='student-profile-create'),
    path('mentor/create/', views.MentorProfileCreateView.as_view(), name='mentor-profile-create'),
    
    # Profile listing
    path('mentors/', views.MentorListView.as_view(), name='mentor-list'),
    
    # Profile details
    path('mentor/<int:mentor_id>/', views.mentor_detail_view, name='mentor-detail'),
    path('student/<int:student_id>/', views.student_detail_view, name='student-detail'),
    
    # Profile stats
    path('stats/', views.profile_stats_view, name='profile-stats'),
]

