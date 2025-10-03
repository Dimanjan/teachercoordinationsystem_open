export interface StudentProfile {
  id: number;
  user: number;
  user_id: number;
  avatar?: string;
  bio: string;
  grade_level: string;
}

export interface MentorProfile {
  id: number;
  user: number;
  user_id: number;
  avatar?: string;
  bio: string;
  subjects: string;
  rating_average: number;
  rating_count: number;
}

export interface StudentProfileCreateRequest {
  grade_level: string;
  bio: string;
}

export interface MentorProfileCreateRequest {
  subjects: string;
  bio: string;
}

export interface ProfileUpdateRequest {
  avatar?: string;
  bio?: string;
  grade_level?: string;
  subjects?: string;
}

export interface ProfileStats {
  profile_type: 'student' | 'mentor' | 'none';
  grade_level?: string;
  subjects?: string;
  rating_average?: number;
  rating_count?: number;
  bio?: string;
  avatar?: string;
  message?: string;
}

export interface MentorDetail {
  mentor: {
    id: number;
    username: string;
    first_name: string;
    last_name: string;
    account_type: string;
    is_verified: boolean;
  };
  profile: {
    subjects: string;
    bio: string;
    rating_average: number;
    rating_count: number;
    avatar?: string;
  };
  recent_ratings: Array<{
    score: number;
    review: string;
    created_at: string;
  }>;
}
