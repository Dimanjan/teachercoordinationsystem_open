export interface Rating {
  id: number;
  student: number;
  student_id: number;
  mentor: number;
  mentor_id: number;
  mentor_name: string;
  score: number;
  review: string;
  created_at: string;
  updated_at: string;
}

export interface RatingCreateRequest {
  mentor_id: number;
  score: number;
  review: string;
}

export interface RatingUpdateRequest {
  score?: number;
  review?: string;
}

export interface RatingStats {
  ratings_given?: number;
  ratings_received?: number;
  average_score_given?: number;
  average_score_received?: number;
  rating_breakdown?: {
    '5_star': number;
    '4_star': number;
    '3_star': number;
    '2_star': number;
    '1_star': number;
  };
  profile_rating_average?: number;
  profile_rating_count?: number;
}

export interface MentorRatingDetail {
  mentor: {
    id: number;
    username: string;
    name: string;
  };
  rating_stats: {
    total_ratings: number;
    average_score: number;
    rating_breakdown: {
      '5_star': number;
      '4_star': number;
      '3_star': number;
      '2_star': number;
      '1_star': number;
    };
  };
  recent_ratings: Array<{
    id: number;
    score: number;
    review: string;
    created_at: string;
  }>;
}
