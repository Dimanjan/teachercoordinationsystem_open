"""
Serializers for the ratings app
"""
from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import Rating

User = get_user_model()


class RatingSerializer(serializers.ModelSerializer):
    """Serializer for rating details"""
    student = serializers.StringRelatedField(read_only=True)
    student_id = serializers.IntegerField(read_only=True)
    mentor = serializers.StringRelatedField(read_only=True)
    mentor_id = serializers.IntegerField(read_only=True)
    mentor_name = serializers.SerializerMethodField()
    
    class Meta:
        model = Rating
        fields = [
            'id', 'student', 'student_id', 'mentor', 'mentor_id',
            'mentor_name', 'score', 'review', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'student', 'student_id', 'created_at', 'updated_at']
    
    def get_mentor_name(self, obj):
        """Get mentor's full name"""
        return f"{obj.mentor.first_name} {obj.mentor.last_name}".strip() or obj.mentor.username


class RatingCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating ratings"""
    
    class Meta:
        model = Rating
        fields = ['mentor_id', 'score', 'review']
    
    def validate_score(self, value):
        """Validate score range"""
        if not 1 <= value <= 5:
            raise serializers.ValidationError("Score must be between 1 and 5")
        return value
    
    def validate_mentor_id(self, value):
        """Validate mentor exists and is a mentor"""
        try:
            mentor = User.objects.get(id=value)
            if not mentor.is_mentor:
                raise serializers.ValidationError("User is not a mentor")
            return value
        except User.DoesNotExist:
            raise serializers.ValidationError("Mentor not found")
    
    def validate(self, attrs):
        """Validate rating business rules"""
        student = self.context['request'].user
        mentor_id = attrs.get('mentor_id')
        
        # Check if student is paid
        if not student.is_paid_student:
            raise serializers.ValidationError("Only paid students can rate mentors")
        
        # Check if trying to rate self
        if student.id == mentor_id:
            raise serializers.ValidationError("Cannot rate yourself")
        
        # Check if already rated this mentor
        if Rating.objects.filter(student=student, mentor_id=mentor_id).exists():
            raise serializers.ValidationError("You have already rated this mentor")
        
        return attrs
    
    def create(self, validated_data):
        """Create rating for current user"""
        student = self.context['request'].user
        mentor_id = validated_data.pop('mentor_id')
        mentor = User.objects.get(id=mentor_id)
        
        return Rating.objects.create(
            student=student,
            mentor=mentor,
            **validated_data
        )


class RatingUpdateSerializer(serializers.ModelSerializer):
    """Serializer for updating ratings"""
    
    class Meta:
        model = Rating
        fields = ['score', 'review']
    
    def validate_score(self, value):
        """Validate score range"""
        if not 1 <= value <= 5:
            raise serializers.ValidationError("Score must be between 1 and 5")
        return value


class RatingListSerializer(serializers.ModelSerializer):
    """Serializer for rating list"""
    mentor_name = serializers.SerializerMethodField()
    
    class Meta:
        model = Rating
        fields = [
            'id', 'mentor_name', 'score', 'review', 'created_at'
        ]
    
    def get_mentor_name(self, obj):
        """Get mentor's full name"""
        return f"{obj.mentor.first_name} {obj.mentor.last_name}".strip() or obj.mentor.username


class MentorRatingSerializer(serializers.ModelSerializer):
    """Serializer for ratings received by mentor"""
    student_name = serializers.SerializerMethodField()
    
    class Meta:
        model = Rating
        fields = [
            'id', 'student_name', 'score', 'review', 'created_at'
        ]
    
    def get_student_name(self, obj):
        """Get student's full name"""
        return f"{obj.student.first_name} {obj.student.last_name}".strip() or obj.student.username

