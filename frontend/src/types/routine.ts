export interface Routine {
  id: number;
  subject: string;
  start_time: string;
  end_time: string;
  tutor: number;
  tutor_name: string;
  selection_mode: 'admin' | 'vote';
  vote_count: number;
}

export interface RoutineCreateRequest {
  subject: string;
  start_time: string;
  end_time: string;
  selection_mode: 'admin' | 'vote';
}

export interface RoutineUpdateRequest {
  subject?: string;
  start_time?: string;
  end_time?: string;
  selection_mode?: 'admin' | 'vote';
}

export interface RoutineFilters {
  tutor_id?: number;
  subject?: string;
  selection_mode?: 'admin' | 'vote';
  start_date?: string;
  end_date?: string;
  upcoming?: boolean;
  search?: string;
}

export interface RoutineStats {
  routine_id: number;
  subject: string;
  start_time: string;
  end_time: string;
  tutor: {
    id: number;
    username: string;
    name: string;
  };
  selection_mode: 'admin' | 'vote';
  vote_count: number;
  is_upcoming: boolean;
  is_past: boolean;
  is_current: boolean;
}
