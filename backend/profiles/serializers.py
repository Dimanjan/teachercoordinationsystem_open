"""
Serializers for the profiles app
"""
from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import StudentProfile, MentorProfile

User = get_user_model()


class StudentProfileSerializer(serializers.ModelSerializer):
    """Serializer for student profile"""
    user = serializers.StringRelatedField(read_only=True)
    user_id = serializers.IntegerField(read_only=True)
    
    class Meta:
        model = StudentProfile
        fields = [
            'id', 'user', 'user_id', 'avatar', 'bio', 'grade_level'
        ]
        read_only_fields = ['id', 'user', 'user_id']


class MentorProfileSerializer(serializers.ModelSerializer):
    """Serializer for mentor profile"""
    user = serializers.StringRelatedField(read_only=True)
    user_id = serializers.IntegerField(read_only=True)
    
    class Meta:
        model = MentorProfile
        fields = [
            'id', 'user', 'user_id', 'avatar', 'bio', 'subjects',
            'rating_average', 'rating_count'
        ]
        read_only_fields = ['id', 'user', 'user_id', 'rating_average', 'rating_count']


class StudentProfileCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating student profile"""
    
    class Meta:
        model = StudentProfile
        fields = ['avatar', 'bio', 'grade_level']
    
    def create(self, validated_data):
        """Create student profile for current user"""
        user = self.context['request'].user
        if not user.is_student:
            raise serializers.ValidationError("Only students can create student profiles")
        
        if hasattr(user, 'studentprofile'):
            raise serializers.ValidationError("Student profile already exists")
        
        return StudentProfile.objects.create(user=user, **validated_data)


class MentorProfileCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating mentor profile"""
    
    class Meta:
        model = MentorProfile
        fields = ['avatar', 'bio', 'subjects']
    
    def create(self, validated_data):
        """Create mentor profile for current user"""
        user = self.context['request'].user
        if not user.is_mentor:
            raise serializers.ValidationError("Only mentors can create mentor profiles")
        
        if hasattr(user, 'mentorprofile'):
            raise serializers.ValidationError("Mentor profile already exists")
        
        return MentorProfile.objects.create(user=user, **validated_data)


class ProfileUpdateSerializer(serializers.ModelSerializer):
    """Serializer for updating profiles"""
    
    class Meta:
        model = None  # Will be set dynamically
        fields = ['avatar', 'bio']
    
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        if self.instance:
            if isinstance(self.instance, StudentProfile):
                self.fields['grade_level'] = serializers.CharField(required=False)
            elif isinstance(self.instance, MentorProfile):
                self.fields['subjects'] = serializers.CharField(required=False)


class MentorListSerializer(serializers.ModelSerializer):
    """Serializer for mentor list with basic info"""
    user = serializers.StringRelatedField(read_only=True)
    
    class Meta:
        model = MentorProfile
        fields = [
            'id', 'user', 'subjects', 'rating_average', 'rating_count'
        ]

