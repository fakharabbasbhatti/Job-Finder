import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getJobs } from "./jobsAPI";

export const fetchJobs = createAsyncThunk("jobs/fetchJobs", async () => {
  return await getJobs();
});

const jobsSlice = createSlice({
  name: "jobs",
  initialState: {
    jobs: [],
    savedJobs: [],
    loading: false,
    search: "",
    category: "all",
    currentPage: 1,
    jobsPerPage: 6,
    darkMode: false,
  },
  reducers: {
    saveJob: (state, action) => {
      const exists = state.savedJobs.find(j => j.id === action.payload.id);
      if (!exists) state.savedJobs.push(action.payload);
    },
    removeJob: (state, action) => {
      state.savedJobs = state.savedJobs.filter(j => j.id !== action.payload);
    },
    setSearch: (state, action) => {
      state.search = action.payload;
    },
    setCategory: (state, action) => {
      state.category = action.payload;
      state.currentPage = 1;
    },
    setPage: (state, action) => {
      state.currentPage = action.payload;
    },
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchJobs.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchJobs.fulfilled, (state, action) => {
        state.loading = false;
        state.jobs = action.payload;
      })
      .addCase(fetchJobs.rejected, (state) => {
        state.loading = false;
      });
  },
});

export const {
  saveJob,
  removeJob,
  setSearch,
  setCategory,
  setPage,
  toggleDarkMode,
} = jobsSlice.actions;

export default jobsSlice.reducer;
