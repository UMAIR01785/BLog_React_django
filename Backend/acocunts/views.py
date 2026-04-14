from django.shortcuts import render
from rest_framework.views import APIView
from django.contrib.auth.models import User
from .serializer import RegisterSerizlizer,UserProfileSerializer,ProfileSerializer
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
# Create your views here.

class RegisterView(APIView):
    def post(self,request):
        serializer=RegisterSerizlizer(data=request.data)
        
        if serializer.is_valid():
            serializer.save()
            return Response({
                "message":"Registertion is successful",
                "data":serializer.data
            },status=status.HTTP_201_CREATED)
            
        return Response({
            "message":"Register is fail",
            'data':serializer.errors
        })
        
        
class ProfileView(APIView):
    permission_classes=[IsAuthenticated]
    
    
    def get(self,request):
        serializer = UserProfileSerializer(request.user)
        return Response({
                "message":"Profile is here",
                "data":serializer.data
            },status=status.HTTP_200_OK)
    
    def put(self,request):
        profile= request.user.profile
        serializer = ProfileSerializer(profile , data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response({
                "message":"Profile updated successfully",
                "data":serializer.data
            },status=status.HTTP_200_OK)
        
        return Response({
            "message":"Profile update failed",
            'data':serializer.errors
        }, status=status.HTTP_400_BAD_REQUEST)