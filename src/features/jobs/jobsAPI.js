import api from "../../services/api";

/**
 * Fetches remote jobs from the API.
 * Added basic error handling to prevent UI crashes.
 */
export const getJobs = async () => {
  try {
    const res = await api.get("/remote-jobs");
    
    // Check if the response and jobs exist
    if (res.data && res.data.jobs) {
      return res.data.jobs;
    }
    
    return []; // Return empty array if structure is unexpected
  } catch (error) {
    // Log error for debugging
    console.error("Error fetching jobs from API:", error.message);
    
    // Return empty array so that the Redux state doesn't break
    return [];
  }
};