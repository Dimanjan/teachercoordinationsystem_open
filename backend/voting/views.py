"""
API views for the voting app
"""
from rest_framework import generics, status, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.contrib.auth import get_user_model
from .models import Vote
from .serializers import (
    VoteSerializer, VoteCreateSerializer, VoteListSerializer,
    VoteResultsSerializer, RoutineVoteResultsSerializer
)

User = get_user_model()


class VoteListView(generics.ListCreateAPIView):
    """List and create votes"""
    permission_classes = [IsAuthenticated]
    
    def get_serializer_class(self):
        if self.request.method == 'POST':
            return VoteCreateSerializer
        return VoteListSerializer
    
    def get_queryset(self):
        """Get votes cast by current user"""
        return Vote.objects.filter(student=self.request.user).order_by('-created_at')
    
    def perform_create(self, serializer):
        """Create vote for current user"""
        serializer.save()


class VoteDetailView(generics.RetrieveDestroyAPIView):
    """Vote detail management"""
    serializer_class = VoteSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        """Get votes cast by current user"""
        return Vote.objects.filter(student=self.request.user)


class MyVotesView(generics.ListAPIView):
    """Get current user's votes"""
    serializer_class = VoteListSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        """Get votes for current user"""
        return Vote.objects.filter(student=self.request.user).order_by('-created_at')


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def routine_votes_view(request, routine_id):
    """Get all votes for a specific routine"""
    from routines.models import Routine
    
    try:
        routine = Routine.objects.get(id=routine_id)
    except Routine.DoesNotExist:
        return Response(
            {'error': 'Routine not found'},
            status=status.HTTP_404_NOT_FOUND
        )
    
    votes = Vote.objects.filter(routine=routine).order_by('-created_at')
    serializer = VoteListSerializer(votes, many=True)
    
    return Response({
        'routine_id': routine.id,
        'routine_subject': routine.subject,
        'total_votes': votes.count(),
        'votes': serializer.data
    })


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def vote_results_view(request, routine_id):
    """Get vote results for a routine"""
    from routines.models import Routine
    from django.db.models import Count
    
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
    
    # Get vote results grouped by candidate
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
def candidate_votes_view(request, candidate_id):
    """Get votes received by a candidate tutor"""
    try:
        candidate = User.objects.get(id=candidate_id)
    except User.DoesNotExist:
        return Response(
            {'error': 'Candidate not found'},
            status=status.HTTP_404_NOT_FOUND
        )
    
    if not candidate.is_mentor:
        return Response(
            {'error': 'User is not a mentor'},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    votes = Vote.objects.filter(candidate_tutor=candidate).order_by('-created_at')
    serializer = VoteListSerializer(votes, many=True)
    
    return Response({
        'candidate_id': candidate.id,
        'candidate_name': f"{candidate.first_name} {candidate.last_name}".strip(),
        'total_votes': votes.count(),
        'votes': serializer.data
    })


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def voting_stats_view(request):
    """Get voting statistics for current user"""
    user = request.user
    
    if user.is_student:
        # Student voting stats
        votes_cast = user.votes.all()
        stats = {
            'votes_cast': votes_cast.count(),
            'routines_voted': votes_cast.values('routine').distinct().count(),
        }
        
        # Get voting history by routine
        voting_history = []
        for vote in votes_cast.select_related('routine', 'candidate_tutor'):
            voting_history.append({
                'routine_id': vote.routine.id,
                'routine_subject': vote.routine.subject,
                'candidate_tutor_id': vote.candidate_tutor.id,
                'candidate_tutor_name': f"{vote.candidate_tutor.first_name} {vote.candidate_tutor.last_name}".strip(),
                'voted_at': vote.created_at,
            })
        
        stats['voting_history'] = voting_history
        
    elif user.is_mentor:
        # Mentor candidate stats
        candidate_votes = user.candidate_votes.all()
        stats = {
            'candidate_votes_received': candidate_votes.count(),
            'routines_candidate_for': candidate_votes.values('routine').distinct().count(),
        }
        
        # Get candidate history
        candidate_history = []
        for vote in candidate_votes.select_related('routine', 'student'):
            candidate_history.append({
                'routine_id': vote.routine.id,
                'routine_subject': vote.routine.subject,
                'student_id': vote.student.id,
                'student_name': f"{vote.student.first_name} {vote.student.last_name}".strip(),
                'voted_at': vote.created_at,
            })
        
        stats['candidate_history'] = candidate_history
        
    else:
        stats = {'message': 'No voting statistics available'}
    
    return Response(stats)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def can_vote_routine_view(request, routine_id):
    """Check if current user can vote for a routine"""
    from routines.models import Routine
    
    try:
        routine = Routine.objects.get(id=routine_id)
    except Routine.DoesNotExist:
        return Response({
            'can_vote': False,
            'reason': 'Routine not found'
        })
    
    if routine.selection_mode != Routine.SelectionMode.VOTE:
        return Response({
            'can_vote': False,
            'reason': 'This routine does not accept votes'
        })
    
    # Check if already voted
    if Vote.objects.filter(student=request.user, routine=routine).exists():
        return Response({
            'can_vote': False,
            'reason': 'You have already voted for this routine'
        })
    
    return Response({
        'can_vote': True,
        'routine_id': routine.id,
        'routine_subject': routine.subject
    })


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def top_candidates_view(request):
    """Get top candidates by vote count"""
    from django.db.models import Count
    
    # Get top candidates by total votes received
    limit = int(request.query_params.get('limit', 10))
    
    top_candidates = User.objects.filter(
        account_type__in=[
            User.AccountType.MENTOR_FREE,
            User.AccountType.MENTOR_VERIFIED_MENTOR,
            User.AccountType.MENTOR_VERIFIED_TUTOR
        ]
    ).annotate(
        total_votes=Count('candidate_votes')
    ).filter(total_votes__gt=0).order_by('-total_votes')[:limit]
    
    data = []
    for candidate in top_candidates:
        data.append({
            'candidate_id': candidate.id,
            'username': candidate.username,
            'name': f"{candidate.first_name} {candidate.last_name}".strip(),
            'total_votes': candidate.total_votes,
        })
    
    return Response(data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def voting_activity_view(request):
    """Get recent voting activity"""
    from django.utils import timezone
    from datetime import timedelta
    
    # Get votes from last 7 days
    week_ago = timezone.now() - timedelta(days=7)
    recent_votes = Vote.objects.filter(created_at__gte=week_ago).order_by('-created_at')
    
    serializer = VoteListSerializer(recent_votes, many=True)
    
    return Response({
        'period': 'last_7_days',
        'total_votes': recent_votes.count(),
        'recent_votes': serializer.data
    })