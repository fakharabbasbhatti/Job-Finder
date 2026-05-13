import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getJobs } from "./jobsAPI";

// Helper function to get initial dark mode preference
const getInitialMode = () => {
  const savedMode = localStorage.getItem("darkMode");
  return savedMode ? JSON.parse(savedMode) : true; // Defaulting to dark for modern look
};

// Helper function to get saved jobs from storage
const getSavedJobs = () => {
  const jobs = localStorage.getItem("savedJobs");
  return jobs ? JSON.parse(jobs) : [];
};

export const fetchJobs = createAsyncThunk("jobs/fetchJobs", async () => {
  return await getJobs();
});

const jobsSlice = createSlice({
  name: "jobs",
  initialState: {
    jobs: [],
    savedJobs: getSavedJobs(), // Ab jobs refresh par gayab nahi hongi
    loading: false,
    search: "",
    category: "all",
    currentPage: 1,
    jobsPerPage: 6,
    darkMode: getInitialMode(), // System remembers user preference
  },
  reducers: {
    saveJob: (state, action) => {
      const exists = state.savedJobs.find(j => j.id === action.payload.id);
      if (!exists) {
        state.savedJobs.push(action.payload);
        localStorage.setItem("savedJobs", JSON.stringify(state.savedJobs));
      }
    },
    removeJob: (state, action) => {
      state.savedJobs = state.savedJobs.filter(j => j.id !== action.payload);
      localStorage.setItem("savedJobs", JSON.stringify(state.savedJobs));
    },
    setSearch: (state, action) => {
      state.search = action.payload;
      state.currentPage = 1; // Reset to page 1 on search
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
      localStorage.setItem("darkMode", JSON.stringify(state.darkMode));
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