# 🚀 Deployment Guide - Teacher Coordination System

This guide covers deploying your Teacher Coordination System to production environments.

## 📋 Prerequisites

- GitHub repository access
- Production database (Supabase recommended)
- Domain name (optional)
- SSL certificate (for HTTPS)

## 🌐 Deployment Options

### Option 1: Heroku (Recommended for Backend)

#### Backend Deployment to Heroku

1. **Install Heroku CLI**
   ```bash
   # macOS
   brew install heroku/brew/heroku
   
   # Windows
   # Download from https://devcenter.heroku.com/articles/heroku-cli
   ```

2. **Login to Heroku**
   ```bash
   heroku login
   ```

3. **Create Heroku App**
   ```bash
   cd backend
   heroku create your-app-name
   ```

4. **Configure Environment Variables**
   ```bash
   heroku config:set DEBUG=False
   heroku config:set SECRET_KEY=your-secret-key
   heroku config:set SUPABASE_DB_HOST=your-supabase-host
   heroku config:set SUPABASE_DB_PASSWORD=your-supabase-password
   heroku config:set ALLOWED_HOSTS=your-app-name.herokuapp.com
   ```

5. **Deploy to Heroku**
   ```bash
   git add .
   git commit -m "Deploy to Heroku"
   git push heroku main
   ```

6. **Run Migrations**
   ```bash
   heroku run python manage.py migrate
   ```

### Option 2: Railway (Alternative for Backend)

1. **Connect GitHub Repository**
   - Go to [Railway](https://railway.app)
   - Connect your GitHub repository
   - Select the backend folder

2. **Configure Environment Variables**
   - Add all required environment variables
   - Set DEBUG=False for production

3. **Deploy**
   - Railway will automatically deploy on push

### Option 3: DigitalOcean App Platform

1. **Create App**
   - Go to DigitalOcean App Platform
   - Connect your GitHub repository
   - Select backend folder

2. **Configure Environment**
   - Add environment variables
   - Set build command: `pip install -r requirements.txt`
   - Set run command: `python manage.py runserver 0.0.0.0:$PORT`

## 🎨 Frontend Deployment

### Option 1: Netlify (Recommended)

1. **Connect Repository**
   - Go to [Netlify](https://netlify.com)
   - Connect your GitHub repository
   - Select the frontend folder

2. **Configure Build Settings**
   - Build command: `npm run build`
   - Publish directory: `build`
   - Node version: 16

3. **Environment Variables**
   - Add `REACT_APP_API_URL` with your backend URL
   - Add `REACT_APP_ENV=production`

4. **Deploy**
   - Netlify will automatically deploy on push

### Option 2: Vercel

1. **Connect Repository**
   - Go to [Vercel](https://vercel.com)
   - Connect your GitHub repository
   - Select the frontend folder

2. **Configure Build**
   - Framework: Create React App
   - Build command: `npm run build`
   - Output directory: `build`

3. **Environment Variables**
   - Add `REACT_APP_API_URL`
   - Add `REACT_APP_ENV=production`

### Option 3: AWS S3 + CloudFront

1. **Build Frontend**
   ```bash
   cd frontend
   npm run build
   ```

2. **Upload to S3**
   - Create S3 bucket
   - Upload build folder contents
   - Configure static website hosting

3. **Set up CloudFront**
   - Create CloudFront distribution
   - Point to S3 bucket
   - Configure custom domain

## 🗄️ Database Setup

### Supabase (Recommended)

1. **Create Supabase Project**
   - Go to [Supabase](https://supabase.com)
   - Create new project
   - Get database credentials

2. **Configure Environment Variables**
   ```
   SUPABASE_DB_HOST=db.your-project-ref.supabase.co
   SUPABASE_DB_PASSWORD=your-password
   ```

3. **Run Migrations**
   ```bash
   python manage.py migrate
   ```

### Alternative: PostgreSQL on Heroku

1. **Add PostgreSQL Add-on**
   ```bash
   heroku addons:create heroku-postgresql:hobby-dev
   ```

2. **Get Database URL**
   ```bash
   heroku config:get DATABASE_URL
   ```

3. **Update Settings**
   ```python
   # In settings.py
   import dj_database_url
   
   DATABASES = {
       'default': dj_database_url.parse(os.environ.get('DATABASE_URL'))
   }
   ```

## 🔧 Production Configuration

### Backend Settings

```python
# settings.py
DEBUG = False
ALLOWED_HOSTS = ['your-domain.com', 'your-app.herokuapp.com']

# Security settings
SECURE_BROWSER_XSS_FILTER = True
SECURE_CONTENT_TYPE_NOSNIFF = True
X_FRAME_OPTIONS = 'DENY'

# CORS settings
CORS_ALLOWED_ORIGINS = [
    "https://your-frontend-domain.com",
    "https://your-app.netlify.app",
]
```

### Frontend Configuration

```javascript
// .env.production
REACT_APP_API_URL=https://your-backend-domain.com
REACT_APP_ENV=production
```

## 🔐 Security Configuration

### SSL/HTTPS Setup

1. **Get SSL Certificate**
   - Use Let's Encrypt (free)
   - Or use platform-provided SSL

2. **Configure HTTPS Redirect**
   ```python
   # Django settings
   SECURE_SSL_REDIRECT = True
   SECURE_PROXY_SSL_HEADER = ('HTTP_X_FORWARDED_PROTO', 'https')
   ```

### Environment Variables Security

1. **Never commit .env files**
2. **Use platform environment variables**
3. **Rotate secrets regularly**
4. **Use strong passwords**

## 📊 Monitoring and Logging

### Backend Monitoring

1. **Heroku Logs**
   ```bash
   heroku logs --tail
   ```

2. **Add Monitoring Service**
   - Sentry for error tracking
   - New Relic for performance monitoring

### Frontend Monitoring

1. **Error Tracking**
   - Sentry for React
   - LogRocket for user sessions

2. **Analytics**
   - Google Analytics
   - Mixpanel for user behavior

## 🚀 CI/CD Pipeline

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Heroku
        uses: akhileshns/heroku-deploy@v3.12.12
        with:
          heroku_api_key: ${{secrets.HEROKU_API_KEY}}
          heroku_app_name: "your-app-name"
          heroku_email: "your-email@example.com"
          appdir: "backend"

  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Netlify
        uses: nwtgck/actions-netlify@v1.2
        with:
          publish-dir: './frontend/build'
          production-branch: main
          github-token: ${{ secrets.GITHUB_TOKEN }}
          deploy-message: "Deploy from GitHub Actions"
        env:
          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
```

## 🔄 Database Migrations

### Production Migrations

1. **Backup Database**
   ```bash
   heroku pg:backups:capture
   ```

2. **Run Migrations**
   ```bash
   heroku run python manage.py migrate
   ```

3. **Create Superuser**
   ```bash
   heroku run python manage.py createsuperuser
   ```

## 📱 Mobile App Deployment

### React Native (Future)

1. **Expo CLI**
   ```bash
   npm install -g @expo/cli
   expo init TeacherCoordinationApp
   ```

2. **Build for Production**
   ```bash
   expo build:android
   expo build:ios
   ```

## 🎯 Performance Optimization

### Backend Optimization

1. **Database Indexing**
   ```python
   class Meta:
       indexes = [
           models.Index(fields=['user', 'created_at']),
       ]
   ```

2. **Caching**
   ```python
   # Redis caching
   CACHES = {
       'default': {
           'BACKEND': 'django_redis.cache.RedisCache',
           'LOCATION': 'redis://127.0.0.1:6379/1',
       }
   }
   ```

### Frontend Optimization

1. **Code Splitting**
   ```javascript
   const LazyComponent = React.lazy(() => import('./Component'));
   ```

2. **Image Optimization**
   - Use WebP format
   - Implement lazy loading
   - Compress images

## 🆘 Troubleshooting

### Common Issues

1. **CORS Errors**
   - Check CORS_ALLOWED_ORIGINS
   - Verify frontend URL

2. **Database Connection**
   - Check environment variables
   - Verify database credentials

3. **Build Failures**
   - Check Node.js version
   - Verify all dependencies

### Debug Commands

```bash
# Check Heroku logs
heroku logs --tail

# Check database connection
heroku run python manage.py dbshell

# Check environment variables
heroku config
```

## 📞 Support

For deployment issues:
- Check platform documentation
- Review error logs
- Contact support team

---

**Your Teacher Coordination System is now ready for production! 🚀**
