"""
Serializers for the voting app
"""
from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import Vote
from routines.models import Routine

User = get_user_model()


class VoteSerializer(serializers.ModelSerializer):
    """Serializer for vote details"""
    student = serializers.StringRelatedField(read_only=True)
    student_id = serializers.IntegerField(read_only=True)
    routine = serializers.StringRelatedField(read_only=True)
    routine_id = serializers.IntegerField(read_only=True)
    candidate_tutor = serializers.StringRelatedField(read_only=True)
    candidate_tutor_id = serializers.IntegerField(read_only=True)
    candidate_tutor_name = serializers.SerializerMethodField()
    routine_subject = serializers.SerializerMethodField()
    
    class Meta:
        model = Vote
        fields = [
            'id', 'student', 'student_id', 'routine', 'routine_id',
            'routine_subject', 'candidate_tutor', 'candidate_tutor_id',
            'candidate_tutor_name', 'created_at'
        ]
        read_only_fields = ['id', 'student', 'student_id', 'created_at']
    
    def get_candidate_tutor_name(self, obj):
        """Get candidate tutor's full name"""
        return f"{obj.candidate_tutor.first_name} {obj.candidate_tutor.last_name}".strip() or obj.candidate_tutor.username
    
    def get_routine_subject(self, obj):
        """Get routine subject"""
        return obj.routine.subject


class VoteCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating votes"""
    
    class Meta:
        model = Vote
        fields = ['routine_id', 'candidate_tutor_id']
    
    def validate_routine_id(self, value):
        """Validate routine exists"""
        try:
            routine = Routine.objects.get(id=value)
            if routine.selection_mode != Routine.SelectionMode.VOTE:
                raise serializers.ValidationError("This routine does not accept votes")
            return value
        except Routine.DoesNotExist:
            raise serializers.ValidationError("Routine not found")
    
    def validate_candidate_tutor_id(self, value):
        """Validate candidate tutor exists and is a mentor"""
        try:
            tutor = User.objects.get(id=value)
            if not tutor.is_mentor:
                raise serializers.ValidationError("Candidate must be a mentor")
            return value
        except User.DoesNotExist:
            raise serializers.ValidationError("Candidate tutor not found")
    
    def validate(self, attrs):
        """Validate vote business rules"""
        student = self.context['request'].user
        routine_id = attrs.get('routine_id')
        candidate_tutor_id = attrs.get('candidate_tutor_id')
        
        # Check if already voted for this routine
        if Vote.objects.filter(student=student, routine_id=routine_id).exists():
            raise serializers.ValidationError("You have already voted for this routine")
        
        # Check if candidate tutor is the same as routine tutor
        try:
            routine = Routine.objects.get(id=routine_id)
            if routine.tutor_id == candidate_tutor_id:
                raise serializers.ValidationError("Cannot vote for the routine's assigned tutor")
        except Routine.DoesNotExist:
            pass  # Already validated in routine_id validation
        
        return attrs
    
    def create(self, validated_data):
        """Create vote for current user"""
        student = self.context['request'].user
        routine_id = validated_data.pop('routine_id')
        candidate_tutor_id = validated_data.pop('candidate_tutor_id')
        
        routine = Routine.objects.get(id=routine_id)
        candidate_tutor = User.objects.get(id=candidate_tutor_id)
        
        return Vote.objects.create(
            student=student,
            routine=routine,
            candidate_tutor=candidate_tutor,
            **validated_data
        )


class VoteListSerializer(serializers.ModelSerializer):
    """Serializer for vote list"""
    routine_subject = serializers.SerializerMethodField()
    candidate_tutor_name = serializers.SerializerMethodField()
    
    class Meta:
        model = Vote
        fields = [
            'id', 'routine_subject', 'candidate_tutor_name', 'created_at'
        ]
    
    def get_routine_subject(self, obj):
        """Get routine subject"""
        return obj.routine.subject
    
    def get_candidate_tutor_name(self, obj):
        """Get candidate tutor's full name"""
        return f"{obj.candidate_tutor.first_name} {obj.candidate_tutor.last_name}".strip() or obj.candidate_tutor.username


class VoteResultsSerializer(serializers.Serializer):
    """Serializer for vote results"""
    candidate_tutor_id = serializers.IntegerField()
    candidate_tutor_name = serializers.CharField()
    vote_count = serializers.IntegerField()
    percentage = serializers.FloatField()


class RoutineVoteResultsSerializer(serializers.ModelSerializer):
    """Serializer for routine vote results"""
    vote_results = VoteResultsSerializer(many=True, read_only=True)
    total_votes = serializers.SerializerMethodField()
    
    class Meta:
        model = Routine
        fields = ['id', 'subject', 'vote_results', 'total_votes']
    
    def get_total_votes(self, obj):
        """Get total number of votes for this routine"""
        return obj.votes.count()

