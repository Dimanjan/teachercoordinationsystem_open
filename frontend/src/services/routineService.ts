import { apiService } from './api';
import { 
  Routine, 
  RoutineCreateRequest, 
  RoutineUpdateRequest, 
  RoutineFilters,
  RoutineStats 
} from '../types/routine';

export const routineService = {
  // CRUD operations
  async getRoutines(filters?: RoutineFilters): Promise<Routine[]> {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          params.append(key, value.toString());
        }
      });
    }
    return apiService.get(`/api/routines/?${params.toString()}`);
  },

  async getRoutine(id: number): Promise<Routine> {
    return apiService.get(`/api/routines/${id}/`);
  },

  async createRoutine(routineData: RoutineCreateRequest): Promise<Routine> {
    return apiService.post('/api/routines/', routineData);
  },

  async updateRoutine(id: number, routineData: RoutineUpdateRequest): Promise<Routine> {
    return apiService.patch(`/api/routines/${id}/`, routineData);
  },

  async deleteRoutine(id: number): Promise<void> {
    return apiService.delete(`/api/routines/${id}/`);
  },

  // Voting
  async voteForRoutine(routineId: number, candidateTutorId: number): Promise<void> {
    return apiService.post('/api/routines/vote/', {
      routine_id: routineId,
      candidate_tutor_id: candidateTutorId,
    });
  },

  async getVoteResults(routineId: number): Promise<any> {
    return apiService.get(`/api/routines/${routineId}/vote-results/`);
  },

  // User-specific routines
  async getUserRoutines(): Promise<Routine[]> {
    return apiService.get('/api/routines/my-routines/');
  },

  async getUpcomingRoutines(): Promise<Routine[]> {
    return apiService.get('/api/routines/upcoming/');
  },

  async getPastRoutines(): Promise<Routine[]> {
    return apiService.get('/api/routines/past/');
  },

  // Statistics
  async getRoutineStats(): Promise<RoutineStats[]> {
    return apiService.get('/api/routines/stats/');
  }
};
