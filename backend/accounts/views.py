"""
API views for the accounts app
"""
from rest_framework import generics, status, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import authenticate
from django.contrib.auth import get_user_model
from django.db import models
from .serializers import (
    UserRegistrationSerializer, UserSerializer, UserUpdateSerializer,
    PasswordChangeSerializer, UserListSerializer
)

User = get_user_model()


class UserRegistrationView(generics.CreateAPIView):
    """User registration endpoint"""
    queryset = User.objects.all()
    serializer_class = UserRegistrationSerializer
    permission_classes = [AllowAny]
    
    def create(self, request, *args, **kwargs):
        """Create user and return JWT tokens"""
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        
        # Generate JWT tokens
        refresh = RefreshToken.for_user(user)
        
        return Response({
            'user': UserSerializer(user).data,
            'tokens': {
                'refresh': str(refresh),
                'access': str(refresh.access_token),
            }
        }, status=status.HTTP_201_CREATED)


@api_view(['POST'])
@permission_classes([AllowAny])
def login_view(request):
    """User login endpoint"""
    username = request.data.get('username')
    password = request.data.get('password')
    
    if not username or not password:
        return Response(
            {'error': 'Username and password required'},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    user = authenticate(username=username, password=password)
    if not user:
        return Response(
            {'error': 'Invalid credentials'},
            status=status.HTTP_401_UNAUTHORIZED
        )
    
    if not user.is_active:
        return Response(
            {'error': 'Account is disabled'},
            status=status.HTTP_401_UNAUTHORIZED
        )
    
    # Generate JWT tokens
    refresh = RefreshToken.for_user(user)
    
    return Response({
        'user': UserSerializer(user).data,
        'tokens': {
            'refresh': str(refresh),
            'access': str(refresh.access_token),
        }
    })


class UserProfileView(generics.RetrieveUpdateAPIView):
    """User profile management"""
    serializer_class = UserSerializer
    permission_classes = [IsAuthenticated]
    
    def get_object(self):
        return self.request.user


class UserUpdateView(generics.UpdateAPIView):
    """Update user details"""
    serializer_class = UserUpdateSerializer
    permission_classes = [IsAuthenticated]
    
    def get_object(self):
        return self.request.user


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def change_password_view(request):
    """Change user password"""
    serializer = PasswordChangeSerializer(data=request.data, context={'request': request})
    if serializer.is_valid():
        user = request.user
        user.set_password(serializer.validated_data['new_password'])
        user.save()
        return Response({'message': 'Password changed successfully'})
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class UserListView(generics.ListAPIView):
    """List all users (for admin or public directory)"""
    serializer_class = UserListSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        """Filter users based on query parameters"""
        queryset = User.objects.all()
        
        # Filter by account type
        account_type = self.request.query_params.get('account_type')
        if account_type:
            queryset = queryset.filter(account_type=account_type)
        
        # Filter by role
        is_student = self.request.query_params.get('is_student')
        if is_student is not None:
            if is_student.lower() == 'true':
                queryset = queryset.filter(account_type__in=[
                    User.AccountType.STUDENT_FREE,
                    User.AccountType.STUDENT_PAID
                ])
            else:
                queryset = queryset.filter(account_type__in=[
                    User.AccountType.MENTOR_FREE,
                    User.AccountType.MENTOR_VERIFIED_MENTOR,
                    User.AccountType.MENTOR_VERIFIED_TUTOR
                ])
        
        # Search by name or username
        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(
                models.Q(first_name__icontains=search) |
                models.Q(last_name__icontains=search) |
                models.Q(username__icontains=search)
            )
        
        return queryset.order_by('username')


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def user_stats_view(request):
    """Get user statistics"""
    user = request.user
    
    stats = {
        'user_id': user.id,
        'username': user.username,
        'account_type': user.account_type,
        'is_student': user.is_student,
        'is_mentor': user.is_mentor,
        'is_verified': user.is_verified,
    }
    
    # Add role-specific stats
    if user.is_student:
        stats.update({
            'ratings_given': user.ratings_given.count(),
            'votes_cast': user.votes.count(),
        })
    
    if user.is_mentor:
        stats.update({
            'ratings_received': user.ratings_received.count(),
            'routines_created': user.routines.count(),
            'candidate_votes': user.candidate_votes.count(),
        })
        
        # Add mentor profile stats if exists
        if hasattr(user, 'mentorprofile'):
            stats.update({
                'rating_average': user.mentorprofile.rating_average,
                'rating_count': user.mentorprofile.rating_count,
                'subjects': user.mentorprofile.subjects,
            })
    
    return Response(stats)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def logout_view(request):
    """User logout (blacklist refresh token)"""
    try:
        refresh_token = request.data.get('refresh_token')
        if refresh_token:
            token = RefreshToken(refresh_token)
            token.blacklist()
        return Response({'message': 'Logged out successfully'})
    except Exception as e:
        return Response(
            {'error': 'Invalid token'},
            status=status.HTTP_400_BAD_REQUEST
        )