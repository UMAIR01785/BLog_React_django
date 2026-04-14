from django.shortcuts import render
from django.shortcuts import get_object_or_404
from rest_framework.views import APIView
from .serializers import PostListSerializer,PostCreateUpdate ,PostDetailSerializer,CategoryListSerializer,PostByCategorySerializer,CommentSerializer
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated,IsAdminUser
from django.http import Http404
# Create your views here.
from .models import Category,Post,Like

class CategoryView(APIView):
    def get(self, request):
        category=Category.objects.all()
        serializer=CategoryListSerializer(category, many=True)
        return Response({
                "message":"Category List are shown",
                "data":serializer.data,
                "success":"Ok"
            },status=status.HTTP_200_OK)
        
    
    

class PostView(APIView):
    
    def get(self,request):
        post=Post.objects.all().select_related('author','category').order_by('-created_at')
        serailizer=PostListSerializer(post , many=True)
        return Response({
            "message":"Post List are shown",
            "data":serailizer.data,
            "success":"Ok"
        },status=status.HTTP_200_OK)
        
        
class PostdetailView(APIView):
    def get(self,request,slug):
        try:
            post=Post.objects.get(slug=slug)
            serializer=PostDetailSerializer(post,context={'request':request})
            return Response({
                "message":"Post is shown",
                "data":serializer.data,
                "success":"Ok"
            },status=status.HTTP_200_OK)
        except Post.DoesNotExist:
            return Response({
                "message":"Post not found",
                "data":'',
                "success":"Failed"
            },status=status.HTTP_404_NOT_FOUND)
        
        
        
        
class PostCreateView(APIView):
    permission_classes=[IsAuthenticated]
    def post(self, request):
        serialzier=PostCreateUpdate(data=request.data)
        if serialzier.is_valid():
            serialzier.save(author=request.user)
            return Response({
             "message":"Post is create",
            "data":serialzier.data,
            "success":"Done"
        },status=status.HTTP_201_CREATED)
        
        return Response({
            "message":"Post is giving the error",
            "data":serialzier.errors,
            "success":"fail"
        },status=status.HTTP_400_BAD_REQUEST)
    
    def put(self,request,id):
        try:
            post=Post.objects.get(id=id)
            if post.author != request.user:
                return Response({
                    "message": "Permission denied"
                }, status=status.HTTP_403_FORBIDDEN)
            serializer=PostCreateUpdate(post, data = request.data)
            if serializer.is_valid():
                serializer.save()
                return Response({
                  "message":"Post is update",
                "data":serializer.data,
                "success":"Update"
            },status=status.HTTP_201_CREATED)
            return Response({
                "message":"Invalid data",
                "data":serializer.errors,
                "success":"Failed"
            },status=status.HTTP_400_BAD_REQUEST)
        except Post.DoesNotExist:
            return Response({
                "message":"Post not found",
                "data":'',
                "success":"Failed"
            },status=status.HTTP_404_NOT_FOUND)
            
    def delete(self,request,id):
        try:
            post=Post.objects.get(id=id)
            if post.author != request.user:
                return Response({
                    "message": "Permission denied"
                }, status=status.HTTP_403_FORBIDDEN)
            post.delete()
            return Response({
                "message":"post is deleted",
                'data':'',
                'success':'Done'
            },status=status.HTTP_202_ACCEPTED)
        except Post.DoesNotExist:
            return Response({
                "message":"Post not found",
                "data":'',
                "success":"Failed"
            },status=status.HTTP_404_NOT_FOUND)
            
            
            
class PostByCategories(APIView):
    def get(self,request,slug):
        try:
            category=Category.objects.prefetch_related('posts',
                                                       qurey_set=Post.objects.order_by('-created_by')).get(slug=slug)
            # Create a copy of the category data with ordered posts
            serializer = PostByCategorySerializer(category)
            data = serializer.data
            # Sort posts by created_at in descending order (latest first)
            
            
            return Response({
                "message":"Category  is Get",
                'data':data,
                'success':'Done'
            },status=status.HTTP_202_ACCEPTED)
            
        except Category.DoesNotExist:
            return Response({
                "message":"Category not found",
                "data":'',
                "success":"Failed"
            },status=status.HTTP_404_NOT_FOUND)
            
            
class LikeView(APIView):
    permission_classes = [IsAuthenticated]
    
    def post(self,request,id):
        user=request.user
        post=get_object_or_404(Post,id=id)
        
        like ,create = Like.objects.get_or_create(user=user , post=post)
        
        if not create:
            like.delete()
            return Response({
                "message":'like is delete',
                'data':'',
                'success':True
            },status=status.HTTP_200_OK)
        
        return Response({
        "message":'like is done',
                'data':'',
                'success':'Done'
            },status=status.HTTP_200_OK)
        
        
class CreateCommentView(APIView):
    permission_classes=[IsAuthenticated]
    def post(self,request,post_id):
        post=Post.objects.get(id=post_id)
        
        serializer= CommentSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(user=request.user,post=post)
            return Response({
                'success':True,
                'message':'The comment is created',
                'data':serializer.data,
                'error':None
            }) 
        
        return Response({
            'success':False,
                'message':'The comment is giving the error',
                'data':None,
                'error':serializer.errors
        },status=status.HTTP_400_BAD_REQUEST)
    
            
                
        
        