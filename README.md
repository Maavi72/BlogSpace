# 🚀 BlogSpace – Full-Stack Blogging Website

**BlogSpace** is a full-stack blogging platform where users can register, log in, and manage their own blog posts. Built with a modern **React frontend**, **Django REST Framework backend**, and **PostgreSQL database**.

## ✨ Features
- 🔐 **User Registration & Login** (Token Authentication)
- 📝 **CRUD Blog Posts** (Create, Read, Update, Delete)
- 🖼️ **Image Upload Support**
- 🛡️ **Protected API Routes**
- ⚙️ **Admin Panel** for managing blogs & users
- 🗄️ **PostgreSQL Database** integration

## 🛠️ Tech Stack
### Frontend
- React
- Axios
- React Router
- Tailwind CSS

### Backend
- Django
- Django REST Framework
- PostgreSQL
- Token Authentication

## 📁 Project Structure
BlogSpace/
│── backend/
│ ├── blog/ (API app)
│ ├── users/ (Auth app)
│ ├── media/
│ ├── manage.py
│ └── requirements.txt
│
│── frontend/
│ ├── src/
│ ├── public/
│ └── package.json

## ⚙️ Setup Instructions

### 🖥️ Backend Setup (Django)
1. Navigate to backend
cd backend

2. Create & activate virtual environment
python -m venv venv

Windows: venv\Scripts\activate
macOS/Linux: source venv/bin/activate
3. Install dependencies
pip install -r requirements.txt

4. Apply migrations
python manage.py migrate

5. Create admin user
python manage.py createsuperuser

6. Run server
python manage.py runserver
**Backend runs at:** `http://127.0.0.1:8000`

### 🌐 Frontend Setup (React)
1. Navigate to frontend
cd ../frontend

2. Install dependencies
npm install

3. Start dev server
npm run dev
**Frontend runs at:** `http://localhost:5173`

## 🔌 API Endpoints

| Method | Endpoint              | Description          |
|--------|----------------------|----------------------|
| POST   | `/api/register/`     | Register user        |
| POST   | `/api/login/`        | Login & get token    |
| GET    | `/api/blogs/`        | List all posts       |
| POST   | `/api/blogs/`        | Create post          |
| GET    | `/api/blogs/:id/`    | Get single post      |
| PUT    | `/api/blogs/:id/`    | Update post          |
| DELETE | `/api/blogs/:id/`    | Delete post          |

## 📸 Screenshots
<img width="1920" height="1128" alt="login" src="https://github.com/user-attachments/assets/572c0a06-0af5-40e9-9437-f612f8154719" />
<img width="1920" height="1128" alt="home" src="https://github.com/user-attachments/assets/674970b3-b7c5-4bbc-bc1e-d341cb19e5fe" />

---

**⭐ Star this repo if you found it helpful!**![Uploading login.png…]()

