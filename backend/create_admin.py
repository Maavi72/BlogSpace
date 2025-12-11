from django.contrib.auth.models import User
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'blog_backend.settings')
django.setup()

username = "Muavia"
password = "admin123"

if not User.objects.filter(username=username).exists():
    User.objects.create_superuser(username, 'admin@example.com', password)
    print(f"Superuser '{username}' created.")
else:
    print(f"Superuser '{username}' already exists.")
