from django.db import models
from django.utils.text import slugify
from cloudinary.models import CloudinaryField
from django.contrib.auth.models import User
# Create your models here.
class Category(models.Model):
    name=models.CharField(max_length=40)
    slug=models.SlugField(blank=True , unique=True, null=True)
    created_at=models.DateTimeField(auto_now_add=True)
    
    
    def save(self,*args, **kwargs):
        self.slug=slugify(self.name)
        return super().save(*args,**kwargs)
    
    def __str__(self):
        return self.name
    
class Post(models.Model):
    
    title=models.CharField(max_length=50)
    slug=models.SlugField(unique=True , blank=True)
    
    image=CloudinaryField('post')
    content=models.TextField()
    
    author=models.ForeignKey(User,on_delete=models.CASCADE)
    category=models.ForeignKey(Category,on_delete=models.CASCADE,related_name='posts')
    
    created_at=models.DateTimeField(auto_now_add=True)
    updated_at=models.DateTimeField(auto_now=True)
    
    
    def __str__(self):
        return self.title
    
    
    def save(self,*args,**kwargs):
        if self.pk:
            old=Post.objects.get(pk=self.pk)
            if old.title != self.title:
                self.slug = slugify(self.title)
        else:
            self.slug=slugify(self.title)
            # Ensure slug is unique
            counter = 1
            original_slug = self.slug
            while Post.objects.filter(slug=self.slug).exists():
                self.slug = f"{original_slug}-{counter}"
                counter += 1
            
        return super().save(*args,**kwargs)
    
    
class Like(models.Model):
    user = models.ForeignKey(User,on_delete=models.CASCADE)
    post= models.ForeignKey(Post ,on_delete=models.CASCADE ,related_name='likes')
    
    class Meta:
        unique_together = ['user', 'post']
    
    def __str__(self):
        return f'{self.user.username}-{self.post.title}'
    
    
class Comments(models.Model):
    user = models.ForeignKey(User,on_delete=models.CASCADE)
    post= models.ForeignKey(Post ,on_delete=models.CASCADE ,related_name='comments')
    text= models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    
    
    def __str__(self):
        return self.user.username
        
    
    