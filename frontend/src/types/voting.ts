export interface Vote {
  id: number;
  routine: number;
  routine_id: number;
  routine_subject: string;
  student: number;
  student_id: number;
  candidate_tutor: number;
  candidate_tutor_id: number;
  candidate_tutor_name: string;
  created_at: string;
}

export interface VoteCreateRequest {
  routine_id: number;
  candidate_tutor_id: number;
}

export interface VoteResults {
  routine_id: number;
  routine_subject: string;
  total_votes: number;
  vote_results: Array<{
    candidate_tutor_id: number;
    candidate_tutor_name: string;
    vote_count: number;
    percentage: number;
  }>;
}

export interface VotingStats {
  votes_cast?: number;
  routines_voted?: number;
  candidate_votes_received?: number;
  routines_candidate_for?: number;
  voting_history?: Array<{
    routine_id: number;
    routine_subject: string;
    candidate_tutor_id: number;
    candidate_tutor_name: string;
    voted_at: string;
  }>;
  candidate_history?: Array<{
    routine_id: number;
    routine_subject: string;
    student_id: number;
    student_name: string;
    voted_at: string;
  }>;
}
