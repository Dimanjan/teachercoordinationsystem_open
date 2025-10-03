#!/bin/bash

# Teacher Coordination System - Complete Git Setup Script
# This script sets up git and pushes your complete project to GitHub

echo "🚀 Setting up Git for Teacher Coordination System..."
echo "📍 Target Repository: https://github.com/Dimanjan/teachercoordinationsystem_open.git"
echo ""

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install Git first."
    echo ""
    echo "📥 Installation options:"
    echo "   macOS: brew install git"
    echo "   Windows: Download from https://git-scm.com/downloads"
    echo "   Linux: sudo apt-get install git"
    echo ""
    echo "🔧 After installing Git, run this script again."
    exit 1
fi

echo "✅ Git $(git --version) detected"

# Check if we're in the right directory
if [ ! -f "README.md" ] || [ ! -d "backend" ] || [ ! -d "frontend" ]; then
    echo "❌ Please run this script from the teachercoordinationsystem root directory"
    echo "   Current directory: $(pwd)"
    echo "   Expected files: README.md, backend/, frontend/"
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
if ! git config user.name &> /dev/null; then
    git config user.name "Dimanjan"
    echo "✅ Git user name set to: Dimanjan"
else
    echo "✅ Git user name already configured: $(git config user.name)"
fi

if ! git config user.email &> /dev/null; then
    git config user.email "dimanjan@example.com"
    echo "✅ Git email set to: dimanjan@example.com"
else
    echo "✅ Git email already configured: $(git config user.email)"
fi

# Add all files
echo "📦 Adding all files to git..."
git add .

# Check what files are being added
echo "📋 Files being added to git:"
git status --porcelain | head -20
if [ $(git status --porcelain | wc -l) -gt 20 ]; then
    echo "... and $(($(git status --porcelain | wc -l) - 20)) more files"
fi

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
echo "   This may take a moment for the first push..."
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
    echo ""
    echo "💡 Troubleshooting:"
    echo "1. Check your GitHub credentials:"
    echo "   git config --global user.name 'Your Name'"
    echo "   git config --global user.email 'your.email@example.com'"
    echo ""
    echo "2. Authenticate with GitHub:"
    echo "   gh auth login  # If you have GitHub CLI"
    echo "   Or use personal access token"
    echo ""
    echo "3. Check repository permissions:"
    echo "   Make sure you have write access to the repository"
    echo ""
    echo "4. Try again:"
    echo "   ./setup_git_complete.sh"
    exit 1
fi
