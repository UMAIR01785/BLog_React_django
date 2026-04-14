from rest_framework import serializers
from .models import Profile
from django.contrib.auth.models import User

class RegisterSerizlizer(serializers.ModelSerializer):
    password=serializers.CharField(write_only=True,style={'input_type':'password'})
    confirmed_password=serializers.CharField(write_only=True,style={'input_type':'password'})
    
    class Meta:
        model=User
        fields=['id','username','email','password','confirmed_password']
        
    def validate_email(self, value):
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError("email is already exist")
        return value
    
    def validate(self, data):
        if data['password'] != data['confirmed_password']:
            raise serializers.ValidationError("Passwords do not match")
        return data
    
    def create(self, validated_data):
        validated_data.pop('confirmed_password')
        return User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password'],
        )
        
        
class ProfileSerializer(serializers.ModelSerializer):
    
    class Meta:
        model = Profile
        fields = ['id','image','bio']
        
class UserProfileSerializer(serializers.ModelSerializer):
    profile=ProfileSerializer(read_only=True)
    
    class Meta:
        model = User
        fields = ['id','username','email','profile']