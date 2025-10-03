"""
Serializers for the routines app
"""
from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import Routine

User = get_user_model()


class RoutineSerializer(serializers.ModelSerializer):
    """Serializer for routine details"""
    tutor = serializers.StringRelatedField(read_only=True)
    tutor_id = serializers.IntegerField(read_only=True)
    tutor_name = serializers.SerializerMethodField()
    vote_count = serializers.SerializerMethodField()
    
    class Meta:
        model = Routine
        fields = [
            'id', 'subject', 'start_time', 'end_time', 'tutor', 'tutor_id',
            'tutor_name', 'selection_mode', 'vote_count'
        ]
        read_only_fields = ['id', 'tutor', 'tutor_id', 'vote_count']
    
    def get_tutor_name(self, obj):
        """Get tutor's full name"""
        return f"{obj.tutor.first_name} {obj.tutor.last_name}".strip() or obj.tutor.username
    
    def get_vote_count(self, obj):
        """Get number of votes for this routine"""
        return obj.votes.count()
    
    def validate(self, attrs):
        """Validate routine timing and business rules"""
        start_time = attrs.get('start_time')
        end_time = attrs.get('end_time')
        
        if start_time and end_time:
            if end_time <= start_time:
                raise serializers.ValidationError("End time must be after start time")
            
            # Check for overlapping routines with same tutor
            tutor = self.context['request'].user
            overlapping = Routine.objects.filter(
                tutor=tutor,
                start_time__lt=end_time,
                end_time__gt=start_time
            ).exclude(id=self.instance.id if self.instance else None)
            
            if overlapping.exists():
                raise serializers.ValidationError("Tutor has overlapping routine at this time")
        
        return attrs


class RoutineCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating routines"""
    
    class Meta:
        model = Routine
        fields = ['subject', 'start_time', 'end_time', 'selection_mode']
    
    def create(self, validated_data):
        """Create routine for current user"""
        user = self.context['request'].user
        if not user.is_mentor:
            raise serializers.ValidationError("Only mentors can create routines")
        
        return Routine.objects.create(tutor=user, **validated_data)


class RoutineUpdateSerializer(serializers.ModelSerializer):
    """Serializer for updating routines"""
    
    class Meta:
        model = Routine
        fields = ['subject', 'start_time', 'end_time', 'selection_mode']
    
    def validate(self, attrs):
        """Validate routine updates"""
        start_time = attrs.get('start_time', self.instance.start_time)
        end_time = attrs.get('end_time', self.instance.end_time)
        
        if end_time <= start_time:
            raise serializers.ValidationError("End time must be after start time")
        
        # Check for overlapping routines
        tutor = self.instance.tutor
        overlapping = Routine.objects.filter(
            tutor=tutor,
            start_time__lt=end_time,
            end_time__gt=start_time
        ).exclude(id=self.instance.id)
        
        if overlapping.exists():
            raise serializers.ValidationError("Tutor has overlapping routine at this time")
        
        return attrs


class RoutineListSerializer(serializers.ModelSerializer):
    """Serializer for routine list"""
    tutor_name = serializers.SerializerMethodField()
    vote_count = serializers.SerializerMethodField()
    
    class Meta:
        model = Routine
        fields = [
            'id', 'subject', 'start_time', 'end_time', 'tutor_name',
            'selection_mode', 'vote_count'
        ]
    
    def get_tutor_name(self, obj):
        """Get tutor's full name"""
        return f"{obj.tutor.first_name} {obj.tutor.last_name}".strip() or obj.tutor.username
    
    def get_vote_count(self, obj):
        """Get number of votes for this routine"""
        return obj.votes.count()


class RoutineVoteSerializer(serializers.Serializer):
    """Serializer for routine voting"""
    candidate_tutor_id = serializers.IntegerField()
    
    def validate_candidate_tutor_id(self, value):
        """Validate candidate tutor"""
        try:
            tutor = User.objects.get(id=value)
            if not tutor.is_mentor:
                raise serializers.ValidationError("Candidate must be a mentor")
            return value
        except User.DoesNotExist:
            raise serializers.ValidationError("Candidate tutor not found")

