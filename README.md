# 🎓 Teacher Coordination System

A comprehensive full-stack application for coordinating teachers, students, and mentors in educational institutions. Built with Django REST API backend and React TypeScript frontend.

## 🌟 Features

### 🔐 Authentication & User Management
- JWT-based authentication with automatic token refresh
- Multiple account types: Student (Free/Paid), Mentor (Free/Verified), Tutor (Verified)
- User profile management with avatars and bio
- Secure password management

### 📅 Routine Management
- Create and manage teaching routines
- Time slot management with start/end times
- Tutor assignment with voting system
- Routine filtering and search

### ⭐ Rating System
- 5-star rating system for mentors
- Detailed review system
- Rating statistics and analytics
- Mentor performance tracking

### 🗳️ Voting System
- Democratic tutor selection for routines
- Real-time vote counting
- Voting history and analytics
- Transparent selection process

### 📊 Dashboard & Analytics
- User overview with quick stats
- Performance metrics
- Recent activity tracking
- System-wide statistics

## 🏗️ Architecture

### Backend (Django REST API)
- **Django 5.2.6** with REST Framework
- **PostgreSQL** database (Supabase)
- **JWT Authentication** with SimpleJWT
- **CORS** enabled for frontend integration
- **Comprehensive API** with full CRUD operations

### Frontend (React TypeScript)
- **React 18** with TypeScript
- **Material-UI** for beautiful components
- **Redux Toolkit** for state management
- **React Router** for navigation
- **Responsive design** for all devices

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js 16+
- PostgreSQL database (Supabase recommended)

### Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Set up environment variables
cp .env.example .env
# Edit .env with your Supabase credentials

# Run migrations
python manage.py migrate

# Create superuser
python manage.py createsuperuser

# Start development server
python manage.py runserver
```

### Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

### Database Setup (Supabase)

1. Create a Supabase project
2. Get your database credentials
3. Update `.env` file with Supabase credentials:
   ```
   SUPABASE_DB_HOST=db.your-project-ref.supabase.co
   SUPABASE_DB_PASSWORD=your-password
   ```
4. Run migrations: `python manage.py migrate`

## 📁 Project Structure

```
teachercoordinationsystem/
├── backend/                 # Django REST API
│   ├── accounts/           # User authentication
│   ├── profiles/           # Student/Mentor profiles
│   ├── routines/           # Routine management
│   ├── ratings/            # Rating system
│   ├── voting/             # Voting system
│   ├── tcs_backend/        # Django settings
│   ├── requirements.txt    # Python dependencies
│   └── manage.py          # Django management
├── frontend/               # React TypeScript app
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/         # Application pages
│   │   ├── services/      # API services
│   │   ├── store/         # Redux store
│   │   ├── types/         # TypeScript types
│   │   └── hooks/         # Custom hooks
│   ├── package.json       # Node dependencies
│   └── public/            # Static files
├── .gitignore            # Git ignore rules
├── setup_git.sh          # Git setup script
└── README.md             # This file
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/login/` - User login
- `POST /api/auth/register/` - User registration
- `POST /api/auth/logout/` - User logout
- `GET /api/auth/user/` - Get current user
- `PATCH /api/auth/user/` - Update user profile

### Routines
- `GET /api/routines/` - List routines
- `POST /api/routines/` - Create routine
- `GET /api/routines/{id}/` - Get routine details
- `PATCH /api/routines/{id}/` - Update routine
- `DELETE /api/routines/{id}/` - Delete routine
- `POST /api/routines/vote/` - Vote for routine

### Ratings
- `GET /api/ratings/` - List ratings
- `POST /api/ratings/` - Create rating
- `GET /api/ratings/{id}/` - Get rating details
- `PATCH /api/ratings/{id}/` - Update rating
- `DELETE /api/ratings/{id}/` - Delete rating

### Voting
- `GET /api/voting/` - List votes
- `POST /api/voting/` - Create vote
- `GET /api/voting/{id}/` - Get vote details
- `DELETE /api/voting/{id}/` - Delete vote

### Profiles
- `GET /api/profiles/` - Get user profile
- `POST /api/profiles/student/` - Create student profile
- `POST /api/profiles/mentor/` - Create mentor profile
- `PATCH /api/profiles/student/` - Update student profile
- `PATCH /api/profiles/mentor/` - Update mentor profile

## 🎨 Frontend Pages

### Authentication
- **Login Page** - User authentication
- **Register Page** - New user registration

### Main Application
- **Dashboard** - User overview and statistics
- **Routines** - Manage teaching routines
- **Ratings** - Rate mentors and view ratings
- **Voting** - Vote for routine tutors

## 🗄️ Database Schema

### Core Models
- **User** - Authentication and basic user info
- **StudentProfile** - Student-specific information
- **MentorProfile** - Mentor-specific information
- **Routine** - Teaching routine details
- **Rating** - Mentor ratings and reviews
- **Vote** - Voting records for routines

## 🔐 Security Features

- JWT token-based authentication
- Password hashing with Django's built-in system
- CORS protection for API endpoints
- Input validation and sanitization
- SQL injection protection
- XSS protection

## 📱 Responsive Design

- Mobile-first approach
- Material-UI components
- Touch-friendly interface
- Optimized for all screen sizes
- Progressive Web App ready

## 🚀 Deployment

### Backend Deployment
- Deploy to Heroku, Railway, or DigitalOcean
- Configure environment variables
- Set up PostgreSQL database
- Run migrations in production

### Frontend Deployment
- Build for production: `npm run build`
- Deploy to Netlify, Vercel, or AWS S3
- Configure API endpoints
- Set up environment variables

## 🧪 Testing

### Backend Testing
```bash
cd backend
python manage.py test
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 📚 Documentation

- **API Documentation** - Complete endpoint reference
- **Frontend Documentation** - Component and page guides
- **Setup Guides** - Step-by-step installation
- **Deployment Guides** - Production deployment

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Check the documentation
- Review the API endpoints
- Contact the development team

## 🎯 Roadmap

### Phase 1 (Current)
- ✅ User authentication and profiles
- ✅ Routine management
- ✅ Rating system
- ✅ Voting system

### Phase 2 (Future)
- 📅 Calendar integration
- 📧 Email notifications
- 📱 Mobile app
- 🔔 Real-time notifications
- 📊 Advanced analytics

---

**Built with ❤️ for educational institutions worldwide**
