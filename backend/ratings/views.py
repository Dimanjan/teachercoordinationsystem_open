"""
API views for the ratings app
"""
from rest_framework import generics, status, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.contrib.auth import get_user_model
from django.db import models
from .models import Rating
from .serializers import (
    RatingSerializer, RatingCreateSerializer, RatingUpdateSerializer,
    RatingListSerializer, MentorRatingSerializer
)

User = get_user_model()


class RatingListView(generics.ListCreateAPIView):
    """List and create ratings"""
    permission_classes = [IsAuthenticated]
    
    def get_serializer_class(self):
        if self.request.method == 'POST':
            return RatingCreateSerializer
        return RatingListSerializer
    
    def get_queryset(self):
        """Get ratings given by current user"""
        return Rating.objects.filter(student=self.request.user).order_by('-created_at')
    
    def perform_create(self, serializer):
        """Create rating for current user"""
        serializer.save()


class RatingDetailView(generics.RetrieveUpdateDestroyAPIView):
    """Rating detail management"""
    serializer_class = RatingSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        """Get ratings given by current user"""
        return Rating.objects.filter(student=self.request.user)
    
    def get_serializer_class(self):
        """Return appropriate serializer based on request method"""
        if self.request.method in ['PUT', 'PATCH']:
            return RatingUpdateSerializer
        return RatingSerializer


class MentorRatingsView(generics.ListAPIView):
    """Get ratings received by a mentor"""
    serializer_class = MentorRatingSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        """Get ratings for specific mentor"""
        mentor_id = self.kwargs.get('mentor_id')
        return Rating.objects.filter(mentor_id=mentor_id).order_by('-created_at')


class MyReceivedRatingsView(generics.ListAPIView):
    """Get ratings received by current user (if mentor)"""
    serializer_class = MentorRatingSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        """Get ratings received by current user"""
        user = self.request.user
        if not user.is_mentor:
            return Rating.objects.none()
        return Rating.objects.filter(mentor=user).order_by('-created_at')


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def rating_stats_view(request):
    """Get rating statistics for current user"""
    user = request.user
    
    if user.is_student:
        # Student stats
        stats = {
            'ratings_given': user.ratings_given.count(),
            'average_score_given': user.ratings_given.aggregate(
                avg_score=models.Avg('score')
            )['avg_score'] or 0,
        }
    elif user.is_mentor:
        # Mentor stats
        ratings_received = user.ratings_received
        stats = {
            'ratings_received': ratings_received.count(),
            'average_score_received': ratings_received.aggregate(
                avg_score=models.Avg('score')
            )['avg_score'] or 0,
            'rating_breakdown': {
                '5_star': ratings_received.filter(score=5).count(),
                '4_star': ratings_received.filter(score=4).count(),
                '3_star': ratings_received.filter(score=3).count(),
                '2_star': ratings_received.filter(score=2).count(),
                '1_star': ratings_received.filter(score=1).count(),
            }
        }
        
        # Add mentor profile stats if exists
        if hasattr(user, 'mentorprofile'):
            profile = user.mentorprofile
            stats.update({
                'profile_rating_average': profile.rating_average,
                'profile_rating_count': profile.rating_count,
            })
    else:
        stats = {'message': 'No rating statistics available'}
    
    return Response(stats)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def mentor_rating_detail_view(request, mentor_id):
    """Get detailed rating information for a mentor"""
    try:
        mentor = User.objects.get(id=mentor_id, account_type__in=[
            User.AccountType.MENTOR_FREE,
            User.AccountType.MENTOR_VERIFIED_MENTOR,
            User.AccountType.MENTOR_VERIFIED_TUTOR
        ])
    except User.DoesNotExist:
        return Response(
            {'error': 'Mentor not found'},
            status=status.HTTP_404_NOT_FOUND
        )
    
    ratings = mentor.ratings_received.all()
    
    # Calculate statistics
    total_ratings = ratings.count()
    if total_ratings > 0:
        average_score = sum(rating.score for rating in ratings) / total_ratings
        rating_breakdown = {
            '5_star': ratings.filter(score=5).count(),
            '4_star': ratings.filter(score=4).count(),
            '3_star': ratings.filter(score=3).count(),
            '2_star': ratings.filter(score=2).count(),
            '1_star': ratings.filter(score=1).count(),
        }
    else:
        average_score = 0
        rating_breakdown = {
            '5_star': 0, '4_star': 0, '3_star': 0, '2_star': 0, '1_star': 0
        }
    
    # Get recent ratings
    recent_ratings = ratings.order_by('-created_at')[:5]
    
    data = {
        'mentor': {
            'id': mentor.id,
            'username': mentor.username,
            'name': f"{mentor.first_name} {mentor.last_name}".strip()
        },
        'rating_stats': {
            'total_ratings': total_ratings,
            'average_score': round(average_score, 2),
            'rating_breakdown': rating_breakdown,
        },
        'recent_ratings': [
            {
                'id': rating.id,
                'score': rating.score,
                'review': rating.review,
                'created_at': rating.created_at,
            }
            for rating in recent_ratings
        ]
    }
    
    return Response(data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def can_rate_mentor_view(request, mentor_id):
    """Check if current user can rate a mentor"""
    user = request.user
    
    if not user.is_paid_student:
        return Response({
            'can_rate': False,
            'reason': 'Only paid students can rate mentors'
        })
    
    if user.id == mentor_id:
        return Response({
            'can_rate': False,
            'reason': 'Cannot rate yourself'
        })
    
    # Check if already rated
    if Rating.objects.filter(student=user, mentor_id=mentor_id).exists():
        return Response({
            'can_rate': False,
            'reason': 'You have already rated this mentor'
        })
    
    # Check if mentor exists and is a mentor
    try:
        mentor = User.objects.get(id=mentor_id)
        if not mentor.is_mentor:
            return Response({
                'can_rate': False,
                'reason': 'User is not a mentor'
            })
    except User.DoesNotExist:
        return Response({
            'can_rate': False,
            'reason': 'Mentor not found'
        })
    
    return Response({
        'can_rate': True})


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def top_rated_mentors_view(request):
    """Get top rated mentors"""
    from profiles.models import MentorProfile
    
    # Get mentors with minimum rating count
    min_ratings = int(request.query_params.get('min_ratings', 1))
    limit = int(request.query_params.get('limit', 10))
    
    mentors = MentorProfile.objects.filter(
        rating_count__gte=min_ratings
    ).order_by('-rating_average', '-rating_count')[:limit]
    
    data = []
    for mentor in mentors:
        data.append({
            'mentor_id': mentor.user.id,
            'username': mentor.user.username,
            'name': f"{mentor.user.first_name} {mentor.user.last_name}".strip(),
            'subjects': mentor.subjects,
            'rating_average': mentor.rating_average,
            'rating_count': mentor.rating_count,
        })
    
    return Response(data)