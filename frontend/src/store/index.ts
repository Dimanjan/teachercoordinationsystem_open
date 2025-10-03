import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import routineReducer from './slices/routineSlice';
import ratingReducer from './slices/ratingSlice';
import votingReducer from './slices/votingSlice';
import profileReducer from './slices/profileSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    routine: routineReducer,
    rating: ratingReducer,
    voting: votingReducer,
    profile: profileReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
