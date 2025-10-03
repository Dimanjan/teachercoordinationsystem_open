"""
URL configuration for routines app
"""
from django.urls import path
from . import views

urlpatterns = [
    # Routine management
    path('', views.RoutineListView.as_view(), name='routine-list'),
    path('<int:pk>/', views.RoutineDetailView.as_view(), name='routine-detail'),
    path('my-routines/', views.MyRoutinesView.as_view(), name='my-routines'),
    
    # Routine voting
    path('<int:routine_id>/vote/', views.vote_for_routine_view, name='routine-vote'),
    path('<int:routine_id>/vote-results/', views.routine_vote_results_view, name='routine-vote-results'),
    
    # Routine stats and filtering
    path('<int:routine_id>/stats/', views.routine_stats_view, name='routine-stats'),
    path('upcoming/', views.upcoming_routines_view, name='upcoming-routines'),
    path('past/', views.past_routines_view, name='past-routines'),
]

