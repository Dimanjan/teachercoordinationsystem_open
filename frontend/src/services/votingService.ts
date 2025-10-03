import { apiService } from './api';
import { 
  Vote, 
  VoteCreateRequest, 
  VoteResults, 
  VotingStats 
} from '../types/voting';

export const votingService = {
  // CRUD operations
  async getVotes(): Promise<Vote[]> {
    return apiService.get('/api/voting/');
  },

  async getVote(id: number): Promise<Vote> {
    return apiService.get(`/api/voting/${id}/`);
  },

  async createVote(voteData: VoteCreateRequest): Promise<Vote> {
    return apiService.post('/api/voting/', voteData);
  },

  async deleteVote(id: number): Promise<void> {
    return apiService.delete(`/api/voting/${id}/`);
  },

  // User votes
  async getUserVotes(): Promise<Vote[]> {
    return apiService.get('/api/voting/my-votes/');
  },

  async getRoutineVotes(routineId: number): Promise<Vote[]> {
    return apiService.get(`/api/voting/routine/${routineId}/`);
  },

  async getVoteResults(routineId: number): Promise<VoteResults> {
    return apiService.get(`/api/voting/routine/${routineId}/results/`);
  },

  async getCandidateVotes(candidateId: number): Promise<Vote[]> {
    return apiService.get(`/api/voting/candidate/${candidateId}/`);
  },

  // Statistics
  async getVotingStats(): Promise<VotingStats> {
    return apiService.get('/api/voting/stats/');
  },

  async getTopCandidates(): Promise<any[]> {
    return apiService.get('/api/voting/top-candidates/');
  },

  async getVotingActivity(): Promise<any[]> {
    return apiService.get('/api/voting/activity/');
  }
};
