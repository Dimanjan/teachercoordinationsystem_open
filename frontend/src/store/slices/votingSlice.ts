import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { votingService } from '../../services/votingService';
import { Vote, VoteCreateRequest, VoteResults } from '../../types/voting';

interface VotingState {
  votes: Vote[];
  currentVote: Vote | null;
  voteResults: VoteResults | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: VotingState = {
  votes: [],
  currentVote: null,
  voteResults: null,
  isLoading: false,
  error: null,
};

// Async thunks
export const fetchVotes = createAsyncThunk(
  'voting/fetchVotes',
  async (_, { rejectWithValue }) => {
    try {
      return await votingService.getVotes();
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to fetch votes');
    }
  }
);

export const fetchVote = createAsyncThunk(
  'voting/fetchVote',
  async (id: number, { rejectWithValue }) => {
    try {
      return await votingService.getVote(id);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to fetch vote');
    }
  }
);

export const createVote = createAsyncThunk(
  'voting/createVote',
  async (voteData: VoteCreateRequest, { rejectWithValue }) => {
    try {
      return await votingService.createVote(voteData);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to create vote');
    }
  }
);

export const deleteVote = createAsyncThunk(
  'voting/deleteVote',
  async (id: number, { rejectWithValue }) => {
    try {
      await votingService.deleteVote(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to delete vote');
    }
  }
);

export const fetchUserVotes = createAsyncThunk(
  'voting/fetchUserVotes',
  async (_, { rejectWithValue }) => {
    try {
      return await votingService.getUserVotes();
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to fetch user votes');
    }
  }
);

export const fetchRoutineVotes = createAsyncThunk(
  'voting/fetchRoutineVotes',
  async (routineId: number, { rejectWithValue }) => {
    try {
      return await votingService.getRoutineVotes(routineId);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to fetch routine votes');
    }
  }
);

export const fetchVoteResults = createAsyncThunk(
  'voting/fetchVoteResults',
  async (routineId: number, { rejectWithValue }) => {
    try {
      return await votingService.getVoteResults(routineId);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to fetch vote results');
    }
  }
);

const votingSlice = createSlice({
  name: 'voting',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setCurrentVote: (state, action: PayloadAction<Vote | null>) => {
      state.currentVote = action.payload;
    },
    setVoteResults: (state, action: PayloadAction<VoteResults | null>) => {
      state.voteResults = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch votes
      .addCase(fetchVotes.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchVotes.fulfilled, (state, action) => {
        state.isLoading = false;
        state.votes = action.payload;
        state.error = null;
      })
      .addCase(fetchVotes.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Fetch single vote
      .addCase(fetchVote.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchVote.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentVote = action.payload;
        state.error = null;
      })
      .addCase(fetchVote.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Create vote
      .addCase(createVote.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createVote.fulfilled, (state, action) => {
        state.isLoading = false;
        state.votes.push(action.payload);
        state.error = null;
      })
      .addCase(createVote.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Delete vote
      .addCase(deleteVote.fulfilled, (state, action) => {
        state.votes = state.votes.filter(v => v.id !== action.payload);
        if (state.currentVote?.id === action.payload) {
          state.currentVote = null;
        }
      })
      // Fetch user votes
      .addCase(fetchUserVotes.fulfilled, (state, action) => {
        state.votes = action.payload;
      })
      // Fetch routine votes
      .addCase(fetchRoutineVotes.fulfilled, (state, action) => {
        state.votes = action.payload;
      })
      // Fetch vote results
      .addCase(fetchVoteResults.fulfilled, (state, action) => {
        state.voteResults = action.payload;
      });
  },
});

export const { clearError, setCurrentVote, setVoteResults } = votingSlice.actions;
export default votingSlice.reducer;
