#!/bin/bash

# Teacher Coordination System - Push to GitHub Script
# This script will push your complete project to GitHub

echo "🚀 Pushing Teacher Coordination System to GitHub..."
echo "📍 Repository: https://github.com/Dimanjan/teachercoordinationsystem_open.git"
echo ""

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install Git first."
    echo "   Visit: https://git-scm.com/downloads"
    echo "   Or install via: brew install git (macOS)"
    exit 1
fi

echo "✅ Git $(git --version) detected"

# Check if we're in the right directory
if [ ! -f "README.md" ] || [ ! -d "backend" ] || [ ! -d "frontend" ]; then
    echo "❌ Please run this script from the teachercoordinationsystem root directory"
    exit 1
fi

echo "✅ Project structure verified"

# Initialize git repository
echo "📁 Initializing git repository..."
git init

# Add remote origin
echo "🔗 Adding remote origin..."
git remote add origin https://github.com/Dimanjan/teachercoordinationsystem_open.git

# Configure git user (if not already configured)
echo "👤 Configuring git user..."
git config user.name "Dimanjan" || echo "Git user already configured"
git config user.email "dimanjan@example.com" || echo "Git email already configured"

# Add all files
echo "📦 Adding all files to git..."
git add .

# Create initial commit
echo "💾 Creating initial commit..."
git commit -m "Initial commit: Teacher Coordination System

🎓 Complete Full-Stack Educational Platform

Backend Features:
✅ Django 5.2.6 REST API with PostgreSQL (Supabase)
✅ JWT Authentication with automatic token refresh
✅ Complete user management (Students, Mentors, Tutors)
✅ Routine management with time slots
✅ 5-star rating system for mentors
✅ Democratic voting system for tutor selection
✅ Comprehensive API documentation
✅ Production-ready configuration

Frontend Features:
✅ React 18 with TypeScript
✅ Material-UI for beautiful, responsive design
✅ Redux Toolkit for state management
✅ Complete authentication system
✅ Dashboard with user overview and statistics
✅ Routine management interface
✅ Rating system with stars and reviews
✅ Voting system with real-time results
✅ Mobile-responsive design

Database:
✅ PostgreSQL with Supabase integration
✅ Complete data models for all features
✅ Proper relationships and constraints
✅ Migration scripts included

Documentation:
✅ Comprehensive README with setup instructions
✅ API documentation with all endpoints
✅ Deployment guide for production
✅ Frontend development documentation
✅ Git setup instructions

Production Ready:
✅ Security best practices implemented
✅ Environment configuration templates
✅ Proper .gitignore for all file types
✅ Setup scripts for easy installation
✅ Deployment guides for multiple platforms

🚀 Ready for production deployment!"

# Set main branch
echo "🌿 Setting main branch..."
git branch -M main

# Push to GitHub
echo "🚀 Pushing to GitHub repository..."
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "🎉 SUCCESS! Your Teacher Coordination System has been pushed to GitHub!"
    echo "📍 Repository: https://github.com/Dimanjan/teachercoordinationsystem_open.git"
    echo ""
    echo "📋 What was pushed:"
    echo "✅ Complete Django backend with REST API"
    echo "✅ Complete React TypeScript frontend"
    echo "✅ Supabase database integration"
    echo "✅ JWT authentication system"
    echo "✅ Routine management system"
    echo "✅ Rating system for mentors"
    echo "✅ Voting system for tutors"
    echo "✅ Comprehensive documentation"
    echo "✅ Production-ready configuration"
    echo "✅ Setup scripts and deployment guides"
    echo ""
    echo "🔧 Next steps:"
    echo "1. Visit your repository: https://github.com/Dimanjan/teachercoordinationsystem_open"
    echo "2. Clone on other machines:"
    echo "   git clone https://github.com/Dimanjan/teachercoordinationsystem_open.git"
    echo "3. Set up the backend:"
    echo "   cd backend && python -m venv .venv && source .venv/bin/activate && pip install -r requirements.txt"
    echo "4. Set up the frontend:"
    echo "   cd frontend && npm install"
    echo "5. Start development:"
    echo "   Backend: python manage.py runserver"
    echo "   Frontend: npm start"
    echo ""
    echo "🎯 Your complete Teacher Coordination System is now on GitHub!"
    echo "📚 Check the README.md for detailed setup instructions"
    echo "🚀 Ready for production deployment!"
else
    echo "❌ Failed to push to GitHub. Please check your credentials and try again."
    echo "💡 You may need to authenticate with GitHub:"
    echo "   git config --global user.name 'Your Name'"
    echo "   git config --global user.email 'your.email@example.com'"
    echo "   Or use GitHub CLI: gh auth login"
    exit 1
fi
