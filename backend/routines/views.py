"""
API views for the routines app
"""
from rest_framework import generics, status, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.utils import timezone
from django.db.models import Q
from .models import Routine
from .serializers import (
    RoutineSerializer, RoutineCreateSerializer, RoutineUpdateSerializer,
    RoutineListSerializer, RoutineVoteSerializer
)

class RoutineListView(generics.ListCreateAPIView):
    """List and create routines"""
    permission_classes = [IsAuthenticated]
    
    def get_serializer_class(self):
        if self.request.method == 'POST':
            return RoutineCreateSerializer
        return RoutineListSerializer
    
    def get_queryset(self):
        """Filter routines based on query parameters"""
        queryset = Routine.objects.all()
        
        # Filter by tutor
        tutor_id = self.request.query_params.get('tutor_id')
        if tutor_id:
            queryset = queryset.filter(tutor_id=tutor_id)
        
        # Filter by subject
        subject = self.request.query_params.get('subject')
        if subject:
            queryset = queryset.filter(subject__icontains=subject)
        
        # Filter by selection mode
        selection_mode = self.request.query_params.get('selection_mode')
        if selection_mode:
            queryset = queryset.filter(selection_mode=selection_mode)
        
        # Filter by date range
        start_date = self.request.query_params.get('start_date')
        end_date = self.request.query_params.get('end_date')
        if start_date:
            queryset = queryset.filter(start_time__date__gte=start_date)
        if end_date:
            queryset = queryset.filter(start_time__date__lte=end_date)
        
        # Filter by upcoming/past
        upcoming = self.request.query_params.get('upcoming')
        if upcoming is not None:
            now = timezone.now()
            if upcoming.lower() == 'true':
                queryset = queryset.filter(start_time__gt=now)
            else:
                queryset = queryset.filter(start_time__lte=now)
        
        # Search
        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(
                Q(subject__icontains=search) |
                Q(tutor__first_name__icontains=search) |
                Q(tutor__last_name__icontains=search) |
                Q(tutor__username__icontains=search)
            )
        
        return queryset.order_by('start_time')
    
    def perform_create(self, serializer):
        """Create routine for current user"""
        serializer.save()


class RoutineDetailView(generics.RetrieveUpdateDestroyAPIView):
    """Routine detail management"""
    serializer_class = RoutineSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        """Filter routines based on user permissions"""
        user = self.request.user
        if user.is_mentor:
            # Mentors can see all routines but only edit their own
            return Routine.objects.all()
        else:
            # Students can see all routines but not edit
            return Routine.objects.all()
    
    def get_serializer_class(self):
        """Return appropriate serializer based on request method"""
        if self.request.method in ['PUT', 'PATCH']:
            return RoutineUpdateSerializer
        return RoutineSerializer
    
    def perform_update(self, serializer):
        """Update routine with permission check"""
        routine = self.get_object()
        if routine.tutor != self.request.user:
            return Response(
                {'error': 'You can only edit your own routines'},
                status=status.HTTP_403_FORBIDDEN
            )
        serializer.save()
    
    def perform_destroy(self, instance):
        """Delete routine with permission check"""
        if instance.tutor != self.request.user:
            return Response(
                {'error': 'You can only delete your own routines'},
                status=status.HTTP_403_FORBIDDEN
            )
        instance.delete()


class MyRoutinesView(generics.ListAPIView):
    """Get current user's routines"""
    serializer_class = RoutineListSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        """Get routines for current user"""
        user = self.request.user
        if user.is_mentor:
            return Routine.objects.filter(tutor=user).order_by('start_time')
        else:
            # Students can see routines they've voted for
            return Routine.objects.filter(votes__student=user).distinct().order_by('start_time')


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def vote_for_routine_view(request, routine_id):
    """Vote for a routine"""
    try:
        routine = Routine.objects.get(id=routine_id)
    except Routine.DoesNotExist:
        return Response(
            {'error': 'Routine not found'},
            status=status.HTTP_404_NOT_FOUND
        )
    
    if routine.selection_mode != Routine.SelectionMode.VOTE:
        return Response(
            {'error': 'This routine does not accept votes'},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    serializer = RoutineVoteSerializer(data=request.data)
    if serializer.is_valid():
        try:
            vote = serializer.save()
            return Response({
                'message': 'Vote cast successfully',
                'vote_id': vote.id
            }, status=status.HTTP_201_CREATED)
        except Exception as e:
            return Response(
                {'error': str(e)},
                status=status.HTTP_400_BAD_REQUEST
            )
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def routine_vote_results_view(request, routine_id):
    """Get vote results for a routine"""
    try:
        routine = Routine.objects.get(id=routine_id)
    except Routine.DoesNotExist:
        return Response(
            {'error': 'Routine not found'},
            status=status.HTTP_404_NOT_FOUND
        )
    
    if routine.selection_mode != Routine.SelectionMode.VOTE:
        return Response(
            {'error': 'This routine does not have voting'},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    # Get vote results
    from django.db.models import Count
    from voting.models import Vote
    
    vote_results = Vote.objects.filter(routine=routine).values(
        'candidate_tutor_id', 'candidate_tutor__first_name', 'candidate_tutor__last_name'
    ).annotate(vote_count=Count('id')).order_by('-vote_count')
    
    total_votes = sum(result['vote_count'] for result in vote_results)
    
    results = []
    for result in vote_results:
        percentage = (result['vote_count'] / total_votes * 100) if total_votes > 0 else 0
        results.append({
            'candidate_tutor_id': result['candidate_tutor_id'],
            'candidate_tutor_name': f"{result['candidate_tutor__first_name']} {result['candidate_tutor__last_name']}".strip(),
            'vote_count': result['vote_count'],
            'percentage': round(percentage, 2)
        })
    
    return Response({
        'routine_id': routine.id,
        'routine_subject': routine.subject,
        'total_votes': total_votes,
        'vote_results': results
    })


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def routine_stats_view(request, routine_id):
    """Get routine statistics"""
    try:
        routine = Routine.objects.get(id=routine_id)
    except Routine.DoesNotExist:
        return Response(
            {'error': 'Routine not found'},
            status=status.HTTP_404_NOT_FOUND
        )
    
    stats = {
        'routine_id': routine.id,
        'subject': routine.subject,
        'start_time': routine.start_time,
        'end_time': routine.end_time,
        'tutor': {
            'id': routine.tutor.id,
            'username': routine.tutor.username,
            'name': f"{routine.tutor.first_name} {routine.tutor.last_name}".strip()
        },
        'selection_mode': routine.selection_mode,
        'vote_count': routine.votes.count(),
        'is_upcoming': routine.start_time > timezone.now(),
        'is_past': routine.end_time < timezone.now(),
        'is_current': routine.start_time <= timezone.now() <= routine.end_time,
    }
    
    return Response(stats)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def upcoming_routines_view(request):
    """Get upcoming routines"""
    now = timezone.now()
    routines = Routine.objects.filter(start_time__gt=now).order_by('start_time')
    
    serializer = RoutineListSerializer(routines, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def past_routines_view(request):
    """Get past routines"""
    now = timezone.now()
    routines = Routine.objects.filter(end_time__lt=now).order_by('-start_time')
    
    serializer = RoutineListSerializer(routines, many=True)
    return Response(serializer.data)