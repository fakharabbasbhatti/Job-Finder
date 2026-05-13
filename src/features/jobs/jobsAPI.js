import api from "../../services/api";

export const getJobs = async () => {
  const res = await api.get("/remote-jobs");
  return res.data.jobs;
};
