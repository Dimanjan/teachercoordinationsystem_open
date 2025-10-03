import { apiService } from './api';
import { 
  Rating, 
  RatingCreateRequest, 
  RatingUpdateRequest, 
  RatingStats,
  MentorRatingDetail 
} from '../types/rating';

export const ratingService = {
  // CRUD operations
  async getRatings(): Promise<Rating[]> {
    return apiService.get('/api/ratings/');
  },

  async getRating(id: number): Promise<Rating> {
    return apiService.get(`/api/ratings/${id}/`);
  },

  async createRating(ratingData: RatingCreateRequest): Promise<Rating> {
    return apiService.post('/api/ratings/', ratingData);
  },

  async updateRating(id: number, ratingData: RatingUpdateRequest): Promise<Rating> {
    return apiService.patch(`/api/ratings/${id}/`, ratingData);
  },

  async deleteRating(id: number): Promise<void> {
    return apiService.delete(`/api/ratings/${id}/`);
  },

  // Mentor ratings
  async getMentorRatings(mentorId: number): Promise<Rating[]> {
    return apiService.get(`/api/ratings/mentor/${mentorId}/`);
  },

  async getReceivedRatings(): Promise<Rating[]> {
    return apiService.get('/api/ratings/received/');
  },

  // Statistics
  async getRatingStats(): Promise<RatingStats> {
    return apiService.get('/api/ratings/stats/');
  },

  async getTopMentors(): Promise<any[]> {
    return apiService.get('/api/ratings/top-mentors/');
  },

  async getMentorRatingDetail(mentorId: number): Promise<MentorRatingDetail> {
    return apiService.get(`/api/ratings/mentor/${mentorId}/detail/`);
  }
};
