import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { routineService } from '../../services/routineService';
import { Routine, RoutineCreateRequest, RoutineUpdateRequest, RoutineFilters } from '../../types/routine';

interface RoutineState {
  routines: Routine[];
  currentRoutine: Routine | null;
  upcomingRoutines: Routine[];
  pastRoutines: Routine[];
  isLoading: boolean;
  error: string | null;
}

const initialState: RoutineState = {
  routines: [],
  currentRoutine: null,
  upcomingRoutines: [],
  pastRoutines: [],
  isLoading: false,
  error: null,
};

// Async thunks
export const fetchRoutines = createAsyncThunk(
  'routine/fetchRoutines',
  async (filters?: RoutineFilters, { rejectWithValue }) => {
    try {
      return await routineService.getRoutines(filters);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to fetch routines');
    }
  }
);

export const fetchRoutine = createAsyncThunk(
  'routine/fetchRoutine',
  async (id: number, { rejectWithValue }) => {
    try {
      return await routineService.getRoutine(id);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to fetch routine');
    }
  }
);

export const createRoutine = createAsyncThunk(
  'routine/createRoutine',
  async (routineData: RoutineCreateRequest, { rejectWithValue }) => {
    try {
      return await routineService.createRoutine(routineData);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to create routine');
    }
  }
);

export const updateRoutine = createAsyncThunk(
  'routine/updateRoutine',
  async ({ id, data }: { id: number; data: RoutineUpdateRequest }, { rejectWithValue }) => {
    try {
      return await routineService.updateRoutine(id, data);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to update routine');
    }
  }
);

export const deleteRoutine = createAsyncThunk(
  'routine/deleteRoutine',
  async (id: number, { rejectWithValue }) => {
    try {
      await routineService.deleteRoutine(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to delete routine');
    }
  }
);

export const voteForRoutine = createAsyncThunk(
  'routine/voteForRoutine',
  async ({ routineId, candidateTutorId }: { routineId: number; candidateTutorId: number }, { rejectWithValue }) => {
    try {
      await routineService.voteForRoutine(routineId, candidateTutorId);
      return { routineId, candidateTutorId };
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to vote');
    }
  }
);

export const fetchUpcomingRoutines = createAsyncThunk(
  'routine/fetchUpcomingRoutines',
  async (_, { rejectWithValue }) => {
    try {
      return await routineService.getUpcomingRoutines();
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to fetch upcoming routines');
    }
  }
);

export const fetchPastRoutines = createAsyncThunk(
  'routine/fetchPastRoutines',
  async (_, { rejectWithValue }) => {
    try {
      return await routineService.getPastRoutines();
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to fetch past routines');
    }
  }
);

const routineSlice = createSlice({
  name: 'routine',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setCurrentRoutine: (state, action: PayloadAction<Routine | null>) => {
      state.currentRoutine = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch routines
      .addCase(fetchRoutines.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchRoutines.fulfilled, (state, action) => {
        state.isLoading = false;
        state.routines = action.payload;
        state.error = null;
      })
      .addCase(fetchRoutines.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Fetch single routine
      .addCase(fetchRoutine.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchRoutine.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentRoutine = action.payload;
        state.error = null;
      })
      .addCase(fetchRoutine.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Create routine
      .addCase(createRoutine.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createRoutine.fulfilled, (state, action) => {
        state.isLoading = false;
        state.routines.push(action.payload);
        state.error = null;
      })
      .addCase(createRoutine.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Update routine
      .addCase(updateRoutine.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateRoutine.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.routines.findIndex(r => r.id === action.payload.id);
        if (index !== -1) {
          state.routines[index] = action.payload;
        }
        if (state.currentRoutine?.id === action.payload.id) {
          state.currentRoutine = action.payload;
        }
        state.error = null;
      })
      .addCase(updateRoutine.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Delete routine
      .addCase(deleteRoutine.fulfilled, (state, action) => {
        state.routines = state.routines.filter(r => r.id !== action.payload);
        if (state.currentRoutine?.id === action.payload) {
          state.currentRoutine = null;
        }
      })
      // Vote for routine
      .addCase(voteForRoutine.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(voteForRoutine.fulfilled, (state, action) => {
        state.isLoading = false;
        const routine = state.routines.find(r => r.id === action.payload.routineId);
        if (routine) {
          routine.vote_count += 1;
        }
        state.error = null;
      })
      .addCase(voteForRoutine.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Fetch upcoming routines
      .addCase(fetchUpcomingRoutines.fulfilled, (state, action) => {
        state.upcomingRoutines = action.payload;
      })
      // Fetch past routines
      .addCase(fetchPastRoutines.fulfilled, (state, action) => {
        state.pastRoutines = action.payload;
      });
  },
});

export const { clearError, setCurrentRoutine } = routineSlice.actions;
export default routineSlice.reducer;
