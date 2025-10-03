# Teacher Coordination System - API Documentation

## Overview
This API provides endpoints for managing users, profiles, routines, ratings, and voting in a teacher coordination system.

## Base URL
```
http://localhost:8000/api/
```

## Authentication
The API uses JWT (JSON Web Token) authentication. Include the access token in the Authorization header:
```
Authorization: Bearer <access_token>
```

## Endpoints

### Authentication (`/api/auth/`)

#### Register User
- **POST** `/api/auth/register/`
- **Description**: Register a new user
- **Body**:
  ```json
  {
    "username": "johndoe",
    "email": "john@example.com",
    "password": "securepassword",
    "password_confirm": "securepassword",
    "first_name": "John",
    "last_name": "Doe",
    "account_type": "student_free"
  }
  ```
- **Response**: User data and JWT tokens

#### Login
- **POST** `/api/auth/login/`
- **Body**:
  ```json
  {
    "username": "johndoe",
    "password": "securepassword"
  }
  ```
- **Response**: User data and JWT tokens

#### Logout
- **POST** `/api/auth/logout/`
- **Body**:
  ```json
  {
    "refresh_token": "refresh_token_here"
  }
  ```

#### Get User Profile
- **GET** `/api/auth/profile/`
- **Headers**: Authorization required
- **Response**: Current user's profile

#### Update User Profile
- **PUT/PATCH** `/api/auth/update/`
- **Headers**: Authorization required
- **Body**:
  ```json
  {
    "first_name": "John",
    "last_name": "Doe",
    "email": "john@example.com"
  }
  ```

#### Change Password
- **POST** `/api/auth/change-password/`
- **Headers**: Authorization required
- **Body**:
  ```json
  {
    "old_password": "oldpassword",
    "new_password": "newpassword",
    "new_password_confirm": "newpassword"
  }
  ```

#### Get User Stats
- **GET** `/api/auth/stats/`
- **Headers**: Authorization required
- **Response**: User statistics

#### List Users
- **GET** `/api/auth/users/`
- **Headers**: Authorization required
- **Query Parameters**:
  - `account_type`: Filter by account type
  - `is_student`: Filter by student status
  - `search`: Search by name or username

### Profiles (`/api/profiles/`)

#### Get/Update Student Profile
- **GET/PUT/PATCH** `/api/profiles/student/`
- **Headers**: Authorization required
- **Response**: Student profile data

#### Get/Update Mentor Profile
- **GET/PUT/PATCH** `/api/profiles/mentor/`
- **Headers**: Authorization required
- **Response**: Mentor profile data

#### Create Student Profile
- **POST** `/api/profiles/student/create/`
- **Headers**: Authorization required
- **Body**:
  ```json
  {
    "grade_level": "11th Grade",
    "bio": "Passionate about mathematics"
  }
  ```

#### Create Mentor Profile
- **POST** `/api/profiles/mentor/create/`
- **Headers**: Authorization required
- **Body**:
  ```json
  {
    "subjects": "Mathematics, Physics",
    "bio": "Experienced teacher"
  }
  ```

#### List Mentors
- **GET** `/api/profiles/mentors/`
- **Headers**: Authorization required
- **Query Parameters**:
  - `subjects`: Filter by subjects
  - `min_rating`: Minimum rating filter
  - `min_ratings`: Minimum number of ratings
  - `search`: Search by name or subjects

#### Get Mentor Details
- **GET** `/api/profiles/mentor/{mentor_id}/`
- **Headers**: Authorization required
- **Response**: Detailed mentor information

#### Get Student Details
- **GET** `/api/profiles/student/{student_id}/`
- **Headers**: Authorization required
- **Response**: Detailed student information

#### Get Profile Stats
- **GET** `/api/profiles/stats/`
- **Headers**: Authorization required
- **Response**: Current user's profile statistics

### Routines (`/api/routines/`)

#### List/Create Routines
- **GET/POST** `/api/routines/`
- **Headers**: Authorization required
- **Query Parameters** (GET):
  - `tutor_id`: Filter by tutor
  - `subject`: Filter by subject
  - `selection_mode`: Filter by selection mode
  - `start_date`: Filter by start date
  - `end_date`: Filter by end date
  - `upcoming`: Filter upcoming routines
  - `search`: Search routines

#### Get/Update/Delete Routine
- **GET/PUT/PATCH/DELETE** `/api/routines/{routine_id}/`
- **Headers**: Authorization required

#### Get My Routines
- **GET** `/api/routines/my-routines/`
- **Headers**: Authorization required
- **Response**: Current user's routines

#### Vote for Routine
- **POST** `/api/routines/{routine_id}/vote/`
- **Headers**: Authorization required
- **Body**:
  ```json
  {
    "candidate_tutor_id": 123
  }
  ```

#### Get Vote Results
- **GET** `/api/routines/{routine_id}/vote-results/`
- **Headers**: Authorization required
- **Response**: Vote results for the routine

#### Get Routine Stats
- **GET** `/api/routines/{routine_id}/stats/`
- **Headers**: Authorization required
- **Response**: Routine statistics

#### Get Upcoming Routines
- **GET** `/api/routines/upcoming/`
- **Headers**: Authorization required
- **Response**: List of upcoming routines

#### Get Past Routines
- **GET** `/api/routines/past/`
- **Headers**: Authorization required
- **Response**: List of past routines

### Ratings (`/api/ratings/`)

#### List/Create Ratings
- **GET/POST** `/api/ratings/`
- **Headers**: Authorization required
- **Body** (POST):
  ```json
  {
    "mentor_id": 123,
    "score": 5,
    "review": "Excellent teacher!"
  }
  ```

#### Get/Update/Delete Rating
- **GET/PUT/PATCH/DELETE** `/api/ratings/{rating_id}/`
- **Headers**: Authorization required

#### Get Mentor Ratings
- **GET** `/api/ratings/mentor/{mentor_id}/`
- **Headers**: Authorization required
- **Response**: Ratings received by mentor

#### Get My Received Ratings
- **GET** `/api/ratings/my-received/`
- **Headers**: Authorization required
- **Response**: Ratings received by current user (if mentor)

#### Get Rating Stats
- **GET** `/api/ratings/stats/`
- **Headers**: Authorization required
- **Response**: Rating statistics for current user

#### Get Mentor Rating Details
- **GET** `/api/ratings/mentor/{mentor_id}/detail/`
- **Headers**: Authorization required
- **Response**: Detailed rating information for mentor

#### Check Can Rate Mentor
- **GET** `/api/ratings/mentor/{mentor_id}/can-rate/`
- **Headers**: Authorization required
- **Response**: Whether user can rate the mentor

#### Get Top Rated Mentors
- **GET** `/api/ratings/top-mentors/`
- **Headers**: Authorization required
- **Query Parameters**:
  - `min_ratings`: Minimum number of ratings
  - `limit`: Number of results to return

### Voting (`/api/voting/`)

#### List/Create Votes
- **GET/POST** `/api/voting/`
- **Headers**: Authorization required
- **Body** (POST):
  ```json
  {
    "routine_id": 123,
    "candidate_tutor_id": 456
  }
  ```

#### Get/Delete Vote
- **GET/DELETE** `/api/voting/{vote_id}/`
- **Headers**: Authorization required

#### Get My Votes
- **GET** `/api/voting/my-votes/`
- **Headers**: Authorization required
- **Response**: Current user's votes

#### Get Routine Votes
- **GET** `/api/voting/routine/{routine_id}/`
- **Headers**: Authorization required
- **Response**: All votes for a routine

#### Get Vote Results
- **GET** `/api/voting/routine/{routine_id}/results/`
- **Headers**: Authorization required
- **Response**: Vote results for a routine

#### Check Can Vote Routine
- **GET** `/api/voting/routine/{routine_id}/can-vote/`
- **Headers**: Authorization required
- **Response**: Whether user can vote for routine

#### Get Candidate Votes
- **GET** `/api/voting/candidate/{candidate_id}/`
- **Headers**: Authorization required
- **Response**: Votes received by candidate

#### Get Voting Stats
- **GET** `/api/voting/stats/`
- **Headers**: Authorization required
- **Response**: Voting statistics for current user

#### Get Top Candidates
- **GET** `/api/voting/top-candidates/`
- **Headers**: Authorization required
- **Query Parameters**:
  - `limit`: Number of results to return

#### Get Voting Activity
- **GET** `/api/voting/activity/`
- **Headers**: Authorization required
- **Response**: Recent voting activity

## Error Responses

All endpoints may return the following error responses:

### 400 Bad Request
```json
{
  "error": "Error message",
  "field_name": ["Field-specific error"]
}
```

### 401 Unauthorized
```json
{
  "error": "Authentication credentials were not provided"
}
```

### 403 Forbidden
```json
{
  "error": "You do not have permission to perform this action"
}
```

### 404 Not Found
```json
{
  "error": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "error": "Internal server error"
}
```

## Account Types

- `student_free`: Free student account
- `student_paid`: Paid student account
- `mentor_free`: Free mentor account
- `mentor_verified`: Verified mentor account
- `tutor_verified`: Verified tutor account

## Selection Modes

- `admin`: Admin-selected routine
- `vote`: Student-voted routine

## Rating Scale

Ratings use a 1-5 scale:
- 1: Poor
- 2: Fair
- 3: Good
- 4: Very Good
- 5: Excellent

## Business Rules

1. Only paid students can rate mentors
2. Users cannot rate themselves
3. Each student can only rate a mentor once
4. Each student can only vote once per routine
5. Students cannot vote for the routine's assigned tutor
6. Only mentors can create routines
7. Users can only edit their own routines
8. Rating aggregation is automatic via Django signals

