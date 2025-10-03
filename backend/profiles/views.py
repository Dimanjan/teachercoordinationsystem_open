"""
API views for the profiles app
"""
from rest_framework import generics, status, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.contrib.auth import get_user_model
from django.db import models
from .models import StudentProfile, MentorProfile
from .serializers import (
    StudentProfileSerializer, MentorProfileSerializer,
    StudentProfileCreateSerializer, MentorProfileCreateSerializer,
    ProfileUpdateSerializer, MentorListSerializer
)

User = get_user_model()


class StudentProfileView(generics.RetrieveUpdateAPIView):
    """Student profile management"""
    serializer_class = StudentProfileSerializer
    permission_classes = [IsAuthenticated]
    
    def get_object(self):
        """Get or create student profile"""
        user = self.request.user
        if not user.is_student:
            return Response(
                {'error': 'Only students can access student profiles'},
                status=status.HTTP_403_FORBIDDEN
            )
        
        profile, created = StudentProfile.objects.get_or_create(user=user)
        return profile
    
    def get_serializer_class(self):
        """Return appropriate serializer based on request method"""
        if self.request.method in ['PUT', 'PATCH']:
            return ProfileUpdateSerializer
        return StudentProfileSerializer


class MentorProfileView(generics.RetrieveUpdateAPIView):
    """Mentor profile management"""
    serializer_class = MentorProfileSerializer
    permission_classes = [IsAuthenticated]
    
    def get_object(self):
        """Get or create mentor profile"""
        user = self.request.user
        if not user.is_mentor:
            return Response(
                {'error': 'Only mentors can access mentor profiles'},
                status=status.HTTP_403_FORBIDDEN
            )
        
        profile, created = MentorProfile.objects.get_or_create(user=user)
        return profile
    
    def get_serializer_class(self):
        """Return appropriate serializer based on request method"""
        if self.request.method in ['PUT', 'PATCH']:
            return ProfileUpdateSerializer
        return MentorProfileSerializer


class StudentProfileCreateView(generics.CreateAPIView):
    """Create student profile"""
    serializer_class = StudentProfileCreateSerializer
    permission_classes = [IsAuthenticated]
    
    def perform_create(self, serializer):
        """Create profile for current user"""
        serializer.save()


class MentorProfileCreateView(generics.CreateAPIView):
    """Create mentor profile"""
    serializer_class = MentorProfileCreateSerializer
    permission_classes = [IsAuthenticated]
    
    def perform_create(self, serializer):
        """Create profile for current user"""
        serializer.save()


class MentorListView(generics.ListAPIView):
    """List all mentors with their profiles"""
    serializer_class = MentorListSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        """Filter mentors based on query parameters"""
        queryset = MentorProfile.objects.all()
        
        # Filter by subjects
        subjects = self.request.query_params.get('subjects')
        if subjects:
            queryset = queryset.filter(subjects__icontains=subjects)
        
        # Filter by minimum rating
        min_rating = self.request.query_params.get('min_rating')
        if min_rating:
            try:
                min_rating = float(min_rating)
                queryset = queryset.filter(rating_average__gte=min_rating)
            except ValueError:
                pass
        
        # Filter by minimum rating count
        min_ratings = self.request.query_params.get('min_ratings')
        if min_ratings:
            try:
                min_ratings = int(min_ratings)
                queryset = queryset.filter(rating_count__gte=min_ratings)
            except ValueError:
                pass
        
        # Search by name or subjects
        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(
                models.Q(user__first_name__icontains=search) |
                models.Q(user__last_name__icontains=search) |
                models.Q(user__username__icontains=search) |
                models.Q(subjects__icontains=search)
            )
        
        return queryset.order_by('-rating_average', '-rating_count')


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def profile_stats_view(request):
    """Get profile statistics"""
    user = request.user
    
    if user.is_student and hasattr(user, 'studentprofile'):
        profile = user.studentprofile
        stats = {
            'profile_type': 'student',
            'grade_level': profile.grade_level,
            'bio': profile.bio,
            'avatar': profile.avatar.url if profile.avatar else None,
        }
    elif user.is_mentor and hasattr(user, 'mentorprofile'):
        profile = user.mentorprofile
        stats = {
            'profile_type': 'mentor',
            'subjects': profile.subjects,
            'rating_average': profile.rating_average,
            'rating_count': profile.rating_count,
            'bio': profile.bio,
            'avatar': profile.avatar.url if profile.avatar else None,
        }
    else:
        stats = {
            'profile_type': 'none',
            'message': 'No profile created yet'
        }
    
    return Response(stats)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def mentor_detail_view(request, mentor_id):
    """Get detailed mentor information"""
    try:
        mentor = User.objects.get(id=mentor_id, account_type__in=[
            User.AccountType.MENTOR_FREE,
            User.AccountType.MENTOR_VERIFIED_MENTOR,
            User.AccountType.MENTOR_VERIFIED_TUTOR
        ])
        
        if not hasattr(mentor, 'mentorprofile'):
            return Response(
                {'error': 'Mentor profile not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        profile = mentor.mentorprofile
        
        # Get recent ratings
        recent_ratings = mentor.ratings_received.order_by('-created_at')[:5]
        
        data = {
            'mentor': {
                'id': mentor.id,
                'username': mentor.username,
                'first_name': mentor.first_name,
                'last_name': mentor.last_name,
                'account_type': mentor.account_type,
                'is_verified': mentor.is_verified,
            },
            'profile': {
                'subjects': profile.subjects,
                'bio': profile.bio,
                'rating_average': profile.rating_average,
                'rating_count': profile.rating_count,
                'avatar': profile.avatar.url if profile.avatar else None,
            },
            'recent_ratings': [
                {
                    'score': rating.score,
                    'review': rating.review,
                    'created_at': rating.created_at,
                }
                for rating in recent_ratings
            ]
        }
        
        return Response(data)
        
    except User.DoesNotExist:
        return Response(
            {'error': 'Mentor not found'},
            status=status.HTTP_404_NOT_FOUND
        )


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def student_detail_view(request, student_id):
    """Get detailed student information"""
    try:
        student = User.objects.get(id=student_id, account_type__in=[
            User.AccountType.STUDENT_FREE,
            User.AccountType.STUDENT_PAID
        ])
        
        if not hasattr(student, 'studentprofile'):
            return Response(
                {'error': 'Student profile not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        profile = student.studentprofile
        
        data = {
            'student': {
                'id': student.id,
                'username': student.username,
                'first_name': student.first_name,
                'last_name': student.last_name,
                'account_type': student.account_type,
                'is_paid': student.is_paid_student,
            },
            'profile': {
                'grade_level': profile.grade_level,
                'bio': profile.bio,
                'avatar': profile.avatar.url if profile.avatar else None,
            }
        }
        
        return Response(data)
        
    except User.DoesNotExist:
        return Response(
            {'error': 'Student not found'},
            status=status.HTTP_404_NOT_FOUND
        )