import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import JobDetail from "../pages/JobDetail";
import SavedJobs from "../pages/SavedJobs";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/job/:id" element={<JobDetail />} />
      <Route path="/saved" element={<SavedJobs />} />
    </Routes>
  );
};

export default AppRoutes;
