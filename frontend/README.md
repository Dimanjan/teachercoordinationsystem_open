# Teacher Coordination System - Frontend

A modern React TypeScript frontend for the Teacher Coordination System, built with Material-UI and Redux Toolkit.

## 🚀 Features

- **Modern React Architecture**: Built with React 18, TypeScript, and functional components
- **Material-UI Design**: Beautiful, responsive UI components
- **State Management**: Redux Toolkit for predictable state management
- **Authentication**: JWT-based authentication with automatic token refresh
- **Real-time Updates**: Live data synchronization with the backend API
- **Responsive Design**: Mobile-first design that works on all devices

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks and concurrent features
- **TypeScript** - Type-safe JavaScript
- **Material-UI (MUI)** - React component library
- **Redux Toolkit** - State management
- **React Router** - Client-side routing
- **React Hook Form** - Form handling
- **Yup** - Schema validation
- **Axios** - HTTP client
- **Date-fns** - Date manipulation

## 📦 Installation

### Prerequisites

- Node.js 16+ and npm
- Backend API running on `http://localhost:8000`

### Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment:**
   ```bash
   cp .env.example .env
   ```
   
   Update `.env` with your API URL:
   ```
   REACT_APP_API_URL=http://localhost:8000
   ```

3. **Start development server:**
   ```bash
   npm start
   ```

4. **Open in browser:**
   Navigate to `http://localhost:3000`

## 🏗️ Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── common/          # Common components (LoadingSpinner, ErrorAlert, etc.)
│   ├── forms/           # Form components
│   ├── layout/          # Layout components (Navigation, Sidebar)
│   └── features/        # Feature-specific components
├── pages/               # Page components
│   ├── auth/            # Authentication pages
│   ├── dashboard/       # Dashboard page
│   ├── routines/        # Routines management
│   ├── ratings/         # Ratings system
│   └── voting/          # Voting system
├── hooks/               # Custom React hooks
├── services/            # API services
├── store/               # Redux store and slices
├── types/               # TypeScript type definitions
├── utils/               # Utility functions
└── styles/              # Global styles
```

## 🔧 Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

## 🎨 UI Components

### Layout Components
- **Layout**: Main application layout with navigation
- **NavigationItem**: Sidebar navigation items
- **ProtectedRoute**: Route protection for authenticated users

### Common Components
- **LoadingSpinner**: Loading indicator
- **ErrorAlert**: Error message display
- **Form Components**: Reusable form elements

### Feature Components
- **RoutineCard**: Display routine information
- **RatingCard**: Display rating information
- **VoteCard**: Display voting options

## 🔐 Authentication

The app uses JWT-based authentication with automatic token refresh:

- **Login**: Username/password authentication
- **Registration**: New user registration with account type selection
- **Token Management**: Automatic token refresh and logout on expiry
- **Protected Routes**: Route protection based on authentication status

## 📱 Pages

### Authentication Pages
- **LoginPage**: User login with form validation
- **RegisterPage**: User registration with account type selection

### Main Pages
- **DashboardPage**: Overview of user data and quick actions
- **RoutinesPage**: Manage and view routines
- **RatingsPage**: Rate mentors and view received ratings
- **VotingPage**: Vote for routine tutors

## 🔄 State Management

Redux Toolkit slices for each feature:

- **authSlice**: User authentication and profile
- **routineSlice**: Routine management
- **ratingSlice**: Rating system
- **votingSlice**: Voting system
- **profileSlice**: User profiles

## 🌐 API Integration

The frontend integrates with the Django REST API:

- **Authentication**: Login, register, logout, token refresh
- **Routines**: CRUD operations, voting
- **Ratings**: Create, update, delete ratings
- **Voting**: Cast votes, view results
- **Profiles**: User profile management

## 🎯 Key Features

### Dashboard
- User profile overview
- Quick stats and metrics
- Upcoming routines
- Recent activity

### Routines Management
- Create and edit routines
- View routine details
- Vote for routine tutors
- Filter and search routines

### Rating System
- Rate mentors with stars and reviews
- View received ratings
- Edit and delete ratings
- Rating statistics

### Voting System
- Vote for preferred tutors
- View voting results
- Track voting history
- Real-time vote counts

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Environment Variables

Create `.env.production` for production:

```
REACT_APP_API_URL=https://your-api-domain.com
REACT_APP_ENV=production
```

### Deploy to Static Hosting

The build creates a `build/` folder that can be deployed to:
- **Netlify**: Drag and drop the build folder
- **Vercel**: Connect your GitHub repository
- **AWS S3**: Upload build folder to S3 bucket
- **GitHub Pages**: Use GitHub Actions for deployment

## 🔧 Development

### Code Style
- ESLint for code linting
- Prettier for code formatting
- TypeScript for type safety

### Testing
- Jest for unit testing
- React Testing Library for component testing

### Performance
- React.memo for component optimization
- useMemo and useCallback for expensive operations
- Lazy loading for route-based code splitting

## 📚 API Documentation

The frontend consumes the following API endpoints:

- **Authentication**: `/api/auth/`
- **Routines**: `/api/routines/`
- **Ratings**: `/api/ratings/`
- **Voting**: `/api/voting/`
- **Profiles**: `/api/profiles/`

See the backend API documentation for detailed endpoint information.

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

---

**Built with ❤️ for the Teacher Coordination System**
