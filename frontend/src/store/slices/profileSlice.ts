import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { profileService } from '../../services/profileService';
import { 
  StudentProfile, 
  MentorProfile, 
  StudentProfileCreateRequest, 
  MentorProfileCreateRequest, 
  ProfileUpdateRequest,
  ProfileStats 
} from '../../types/profile';

interface ProfileState {
  studentProfile: StudentProfile | null;
  mentorProfile: MentorProfile | null;
  mentors: MentorProfile[];
  profileStats: ProfileStats | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: ProfileState = {
  studentProfile: null,
  mentorProfile: null,
  mentors: [],
  profileStats: null,
  isLoading: false,
  error: null,
};

// Async thunks
export const fetchProfile = createAsyncThunk(
  'profile/fetchProfile',
  async (_, { rejectWithValue }) => {
    try {
      return await profileService.getProfile();
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to fetch profile');
    }
  }
);

export const fetchStudentProfile = createAsyncThunk(
  'profile/fetchStudentProfile',
  async (_, { rejectWithValue }) => {
    try {
      return await profileService.getStudentProfile();
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to fetch student profile');
    }
  }
);

export const createStudentProfile = createAsyncThunk(
  'profile/createStudentProfile',
  async (profileData: StudentProfileCreateRequest, { rejectWithValue }) => {
    try {
      return await profileService.createStudentProfile(profileData);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to create student profile');
    }
  }
);

export const updateStudentProfile = createAsyncThunk(
  'profile/updateStudentProfile',
  async (profileData: ProfileUpdateRequest, { rejectWithValue }) => {
    try {
      return await profileService.updateStudentProfile(profileData);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to update student profile');
    }
  }
);

export const fetchMentorProfile = createAsyncThunk(
  'profile/fetchMentorProfile',
  async (_, { rejectWithValue }) => {
    try {
      return await profileService.getMentorProfile();
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to fetch mentor profile');
    }
  }
);

export const createMentorProfile = createAsyncThunk(
  'profile/createMentorProfile',
  async (profileData: MentorProfileCreateRequest, { rejectWithValue }) => {
    try {
      return await profileService.createMentorProfile(profileData);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to create mentor profile');
    }
  }
);

export const updateMentorProfile = createAsyncThunk(
  'profile/updateMentorProfile',
  async (profileData: ProfileUpdateRequest, { rejectWithValue }) => {
    try {
      return await profileService.updateMentorProfile(profileData);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to update mentor profile');
    }
  }
);

export const fetchMentors = createAsyncThunk(
  'profile/fetchMentors',
  async (_, { rejectWithValue }) => {
    try {
      return await profileService.getMentors();
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to fetch mentors');
    }
  }
);

export const fetchProfileStats = createAsyncThunk(
  'profile/fetchProfileStats',
  async (_, { rejectWithValue }) => {
    try {
      return await profileService.getProfileStats();
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to fetch profile stats');
    }
  }
);

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch profile
      .addCase(fetchProfile.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchProfile.fulfilled, (state, action) => {
        state.isLoading = false;
        state.profileStats = action.payload;
        state.error = null;
      })
      .addCase(fetchProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Fetch student profile
      .addCase(fetchStudentProfile.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchStudentProfile.fulfilled, (state, action) => {
        state.isLoading = false;
        state.studentProfile = action.payload;
        state.error = null;
      })
      .addCase(fetchStudentProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Create student profile
      .addCase(createStudentProfile.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createStudentProfile.fulfilled, (state, action) => {
        state.isLoading = false;
        state.studentProfile = action.payload;
        state.error = null;
      })
      .addCase(createStudentProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Update student profile
      .addCase(updateStudentProfile.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateStudentProfile.fulfilled, (state, action) => {
        state.isLoading = false;
        state.studentProfile = action.payload;
        state.error = null;
      })
      .addCase(updateStudentProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Fetch mentor profile
      .addCase(fetchMentorProfile.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchMentorProfile.fulfilled, (state, action) => {
        state.isLoading = false;
        state.mentorProfile = action.payload;
        state.error = null;
      })
      .addCase(fetchMentorProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Create mentor profile
      .addCase(createMentorProfile.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createMentorProfile.fulfilled, (state, action) => {
        state.isLoading = false;
        state.mentorProfile = action.payload;
        state.error = null;
      })
      .addCase(createMentorProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Update mentor profile
      .addCase(updateMentorProfile.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateMentorProfile.fulfilled, (state, action) => {
        state.isLoading = false;
        state.mentorProfile = action.payload;
        state.error = null;
      })
      .addCase(updateMentorProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Fetch mentors
      .addCase(fetchMentors.fulfilled, (state, action) => {
        state.mentors = action.payload;
      })
      // Fetch profile stats
      .addCase(fetchProfileStats.fulfilled, (state, action) => {
        state.profileStats = action.payload;
      });
  },
});

export const { clearError } = profileSlice.actions;
export default profileSlice.reducer;
