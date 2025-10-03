"""
URL configuration for voting app
"""
from django.urls import path
from . import views

urlpatterns = [
    # Vote management
    path('', views.VoteListView.as_view(), name='vote-list'),
    path('<int:pk>/', views.VoteDetailView.as_view(), name='vote-detail'),
    path('my-votes/', views.MyVotesView.as_view(), name='my-votes'),
    
    # Routine voting
    path('routine/<int:routine_id>/', views.routine_votes_view, name='routine-votes'),
    path('routine/<int:routine_id>/results/', views.vote_results_view, name='vote-results'),
    path('routine/<int:routine_id>/can-vote/', views.can_vote_routine_view, name='can-vote-routine'),
    
    # Candidate voting
    path('candidate/<int:candidate_id>/', views.candidate_votes_view, name='candidate-votes'),
    
    # Voting stats and activity
    path('stats/', views.voting_stats_view, name='voting-stats'),
    path('top-candidates/', views.top_candidates_view, name='top-candidates'),
    path('activity/', views.voting_activity_view, name='voting-activity'),
]

