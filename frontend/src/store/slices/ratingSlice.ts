import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { ratingService } from '../../services/ratingService';
import { Rating, RatingCreateRequest, RatingUpdateRequest } from '../../types/rating';

interface RatingState {
  ratings: Rating[];
  currentRating: Rating | null;
  receivedRatings: Rating[];
  isLoading: boolean;
  error: string | null;
}

const initialState: RatingState = {
  ratings: [],
  currentRating: null,
  receivedRatings: [],
  isLoading: false,
  error: null,
};

// Async thunks
export const fetchRatings = createAsyncThunk(
  'rating/fetchRatings',
  async (_, { rejectWithValue }) => {
    try {
      return await ratingService.getRatings();
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to fetch ratings');
    }
  }
);

export const fetchRating = createAsyncThunk(
  'rating/fetchRating',
  async (id: number, { rejectWithValue }) => {
    try {
      return await ratingService.getRating(id);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to fetch rating');
    }
  }
);

export const createRating = createAsyncThunk(
  'rating/createRating',
  async (ratingData: RatingCreateRequest, { rejectWithValue }) => {
    try {
      return await ratingService.createRating(ratingData);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to create rating');
    }
  }
);

export const updateRating = createAsyncThunk(
  'rating/updateRating',
  async ({ id, data }: { id: number; data: RatingUpdateRequest }, { rejectWithValue }) => {
    try {
      return await ratingService.updateRating(id, data);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to update rating');
    }
  }
);

export const deleteRating = createAsyncThunk(
  'rating/deleteRating',
  async (id: number, { rejectWithValue }) => {
    try {
      await ratingService.deleteRating(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to delete rating');
    }
  }
);

export const fetchMentorRatings = createAsyncThunk(
  'rating/fetchMentorRatings',
  async (mentorId: number, { rejectWithValue }) => {
    try {
      return await ratingService.getMentorRatings(mentorId);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to fetch mentor ratings');
    }
  }
);

export const fetchReceivedRatings = createAsyncThunk(
  'rating/fetchReceivedRatings',
  async (_, { rejectWithValue }) => {
    try {
      return await ratingService.getReceivedRatings();
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to fetch received ratings');
    }
  }
);

const ratingSlice = createSlice({
  name: 'rating',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setCurrentRating: (state, action: PayloadAction<Rating | null>) => {
      state.currentRating = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch ratings
      .addCase(fetchRatings.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchRatings.fulfilled, (state, action) => {
        state.isLoading = false;
        state.ratings = action.payload;
        state.error = null;
      })
      .addCase(fetchRatings.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Fetch single rating
      .addCase(fetchRating.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchRating.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentRating = action.payload;
        state.error = null;
      })
      .addCase(fetchRating.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Create rating
      .addCase(createRating.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createRating.fulfilled, (state, action) => {
        state.isLoading = false;
        state.ratings.push(action.payload);
        state.error = null;
      })
      .addCase(createRating.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Update rating
      .addCase(updateRating.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateRating.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.ratings.findIndex(r => r.id === action.payload.id);
        if (index !== -1) {
          state.ratings[index] = action.payload;
        }
        if (state.currentRating?.id === action.payload.id) {
          state.currentRating = action.payload;
        }
        state.error = null;
      })
      .addCase(updateRating.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Delete rating
      .addCase(deleteRating.fulfilled, (state, action) => {
        state.ratings = state.ratings.filter(r => r.id !== action.payload);
        if (state.currentRating?.id === action.payload) {
          state.currentRating = null;
        }
      })
      // Fetch mentor ratings
      .addCase(fetchMentorRatings.fulfilled, (state, action) => {
        state.ratings = action.payload;
      })
      // Fetch received ratings
      .addCase(fetchReceivedRatings.fulfilled, (state, action) => {
        state.receivedRatings = action.payload;
      });
  },
});

export const { clearError, setCurrentRating } = ratingSlice.actions;
export default ratingSlice.reducer;
