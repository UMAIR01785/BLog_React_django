from django.urls import path
from acocunts.views import RegisterView,ProfileView
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from post.views import PostView,PostCreateView,PostdetailView,CategoryView,PostByCategories,LikeView,CreateCommentView



urlpatterns = [
    path('register/',RegisterView.as_view()),
      path('login/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path("profile/", ProfileView.as_view()),
    path('category/',CategoryView.as_view()),
    path('category/<slug:slug>/',PostByCategories.as_view()),
    path('post/',PostView.as_view()),
    path('post/<slug:slug>/',PostdetailView.as_view()),
    path('post_create/',PostCreateView.as_view()),
    path('post_create/<int:id>/',PostCreateView.as_view()),
    path('like/<int:id>/',LikeView.as_view()),
    path('comment/<int:post_id>/',CreateCommentView.as_view()),
    
    
    
    
]
