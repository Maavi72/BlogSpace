from django.urls import path
from .views import (
    RegisterAPIView,
    LoginAPIView,
    LogoutAPIView,
    BlogListCreateAPIView,
    BlogDetailAPIView,
    CategoryListCreateAPIView,
)

urlpatterns = [
    
    path('register/', RegisterAPIView.as_view(), name='register'),
    path('login/', LoginAPIView.as_view(), name='login'),
    path('logout/', LogoutAPIView.as_view(), name='logout'),

    
    path('blogs/', BlogListCreateAPIView.as_view(), name='blog-list-create'),
    path('blogs/<int:pk>/', BlogDetailAPIView.as_view(), name='blog-detail'),

    
    path('categories/', CategoryListCreateAPIView.as_view(), name='category-list-create'),
]
