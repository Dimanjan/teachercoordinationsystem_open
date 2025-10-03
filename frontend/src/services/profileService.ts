import { apiService } from './api';
import { 
  StudentProfile, 
  MentorProfile, 
  StudentProfileCreateRequest, 
  MentorProfileCreateRequest, 
  ProfileUpdateRequest,
  ProfileStats,
  MentorDetail 
} from '../types/profile';

export const profileService = {
  // Student profiles
  async getStudentProfile(): Promise<StudentProfile> {
    return apiService.get('/api/profiles/student/');
  },

  async createStudentProfile(profileData: StudentProfileCreateRequest): Promise<StudentProfile> {
    return apiService.post('/api/profiles/student/', profileData);
  },

  async updateStudentProfile(profileData: ProfileUpdateRequest): Promise<StudentProfile> {
    return apiService.patch('/api/profiles/student/', profileData);
  },

  // Mentor profiles
  async getMentorProfile(): Promise<MentorProfile> {
    return apiService.get('/api/profiles/mentor/');
  },

  async createMentorProfile(profileData: MentorProfileCreateRequest): Promise<MentorProfile> {
    return apiService.post('/api/profiles/mentor/', profileData);
  },

  async updateMentorProfile(profileData: ProfileUpdateRequest): Promise<MentorProfile> {
    return apiService.patch('/api/profiles/mentor/', profileData);
  },

  // General profile operations
  async getProfile(): Promise<ProfileStats> {
    return apiService.get('/api/profiles/');
  },

  async getMentors(): Promise<MentorProfile[]> {
    return apiService.get('/api/profiles/mentors/');
  },

  async getMentorDetail(mentorId: number): Promise<MentorDetail> {
    return apiService.get(`/api/profiles/mentor/${mentorId}/`);
  },

  // Statistics
  async getProfileStats(): Promise<ProfileStats> {
    return apiService.get('/api/profiles/stats/');
  }
};
