"""
URL configuration for ratings app
"""
from django.urls import path
from . import views

urlpatterns = [
    # Rating management
    path('', views.RatingListView.as_view(), name='rating-list'),
    path('<int:pk>/', views.RatingDetailView.as_view(), name='rating-detail'),
    
    # Mentor ratings
    path('mentor/<int:mentor_id>/', views.MentorRatingsView.as_view(), name='mentor-ratings'),
    path('my-received/', views.MyReceivedRatingsView.as_view(), name='my-received-ratings'),
    
    # Rating stats and details
    path('stats/', views.rating_stats_view, name='rating-stats'),
    path('mentor/<int:mentor_id>/detail/', views.mentor_rating_detail_view, name='mentor-rating-detail'),
    path('mentor/<int:mentor_id>/can-rate/', views.can_rate_mentor_view, name='can-rate-mentor'),
    
    # Top rated mentors
    path('top-mentors/', views.top_rated_mentors_view, name='top-rated-mentors'),
]

