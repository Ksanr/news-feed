import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  loading: false,
  error: null,
  hasMore: true, // есть ли ещё новости
};

const newsSlice = createSlice({
  name: 'news',
  initialState,
  reducers: {
    fetchFirstRequested(state) {
      state.loading = true;
      state.error = null;
    },
    fetchFirstSucceeded(state, action) {
      state.loading = false;
      state.items = action.payload;
      state.hasMore = action.payload.length === 5; // если 5, то возможно ещё есть
    },
    fetchFirstFailed(state, action) {
      state.loading = false;
      state.error = action.payload;
    },

    fetchMoreRequested(state) {
      state.loading = true;
      state.error = null;
    },
    fetchMoreSucceeded(state, action) {
      state.loading = false;
      const newItems = action.payload;
      state.items = [...state.items, ...newItems];
      state.hasMore = newItems.length === 5;
    },
    fetchMoreFailed(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    resetError(state) {
      state.error = null;
    },
  },
});

export const {
  fetchFirstRequested,
  fetchFirstSucceeded,
  fetchFirstFailed,
  fetchMoreRequested,
  fetchMoreSucceeded,
  fetchMoreFailed,
  resetError,
} = newsSlice.actions;

export default newsSlice.reducer;