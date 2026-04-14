from rest_framework import serializers
from .models import Category,Post,Comments


class CategoryListSerializer(serializers.ModelSerializer):
    
    slug=serializers.ReadOnlyField()
    class Meta:
        model = Category
        fields = ['id','name','slug']

class PostListSerializer(serializers.ModelSerializer):
    author=serializers.StringRelatedField()
    category=serializers.StringRelatedField()
    slug=serializers.ReadOnlyField()
    image=serializers.SerializerMethodField()
    created_at=serializers.DateTimeField(format="%d %b %Y") 
    short_content=serializers.SerializerMethodField()  
    
    class Meta:
        model = Post
        fields = [ 'id' ,'author' , 'category' ,'title' ,'image' ,'short_content','slug','created_at' ]
        
    
    def get_image(self, obj):
        if obj.image:
            return obj.image.url
        return None
    
    def get_short_content(self,obj):
        return obj.content[:10]+'.....'
class CommentSerializer(serializers.ModelSerializer):
    user= serializers.StringRelatedField(read_only=True)
    
    class Meta:
        model = Comments
        fields = ['id','user','text','created_at']
         
        
    def create(self, validated_data):
        
        return  Comments.objects.create(
           **validated_data
        )
    
    
class PostDetailSerializer(serializers.ModelSerializer):
    comment=serializers.SerializerMethodField()
    category=serializers.StringRelatedField()
    author = serializers.StringRelatedField()
    slug=serializers.ReadOnlyField()
    image = serializers.SerializerMethodField()
    created_at = serializers.DateTimeField(format="%d %b %Y")
    updated_at = serializers.DateTimeField(format="%d %b %Y")
    like_count=serializers.SerializerMethodField()
    is_like=serializers.SerializerMethodField()
    
    class Meta:
        model = Post
        fields = ['id','author','category','title','image','content','slug','created_at','updated_at','like_count','is_like','comment']
        
    def get_image(self, obj):
        if obj.image:
            return obj.image.url
        return None
    
    def get_like_count(self,obj):
        return obj.likes.count()
    
    def get_is_like(self,obj):
        request = self.context.get('request')
        
        if request and request.user.is_authenticated:
            return obj.likes.filter(user=request.user).exists()
        
        return False
    def get_comment(self,obj):
        comment=Comments.objects.filter(post=obj).order_by("-created_at")
        return CommentSerializer(comment,many=True).data
    
    
class PostCreateUpdate(serializers.ModelSerializer):
    
    author=serializers.ReadOnlyField(source='author.username')
    
    class Meta:
        model = Post
        fields = ['category','author','title','image','content']
        

class PostSerializer(serializers.ModelSerializer):
    short_content=serializers.SerializerMethodField()
    slug=serializers.ReadOnlyField()
    author=serializers.StringRelatedField()
    category=serializers.StringRelatedField()
    image=serializers.SerializerMethodField()
    
    class Meta:
        model = Post
        fields = ['id','slug','author','category','title','image','short_content','created_at']
    
    def get_short_content(self,obj):
        return obj.content[:10]+"...."
    
    def get_image(self, obj):
        if obj.image:
            return obj.image.url
        return None




class PostByCategorySerializer(serializers.ModelSerializer):
    posts = PostSerializer(many=True , read_only=True)
    
    class Meta:
        model = Category
        fields = ['id','name','slug','posts']
        
        

        
        
        
    
    

    