import os
import django
from django.conf import settings


os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'blog_backend.settings')
django.setup()

from django.contrib.auth.models import User
from api.models import Blog

def print_debug_info():
    print("-" * 30)
    print("USERS:")
    for u in User.objects.all():
        print(f"ID: {u.id} | Username: '{u.username}' | IsStaff: {u.is_staff}")

    print("-" * 30)
    print("LATEST 5 BLOGS:")
    blogs = Blog.objects.all().order_by('-created_at')[:5]
    for b in blogs:
        author_name = b.author.username if b.author else "None"
        print(f"ID: {b.id} | Title: '{b.title}' | Author: '{author_name}'")
    print("-" * 30)

if __name__ == "__main__":
    with open('debug_output.txt', 'w') as f:
        
        import sys
        original_stdout = sys.stdout
        sys.stdout = f
        print_debug_info()
        sys.stdout = original_stdout
