import { Routes, Route, useLocation } from "react-router-dom";
// Agar aap animations add karna chahte hain to 'AnimatePresence' use kar sakte hain
import Home from "../pages/Home";
import JobDetail from "../pages/JobDetail";
import SavedJobs from "../pages/SavedJobs";

const AppRoutes = () => {
  const location = useLocation();

  return (
    <div className="bg-[#020617] min-h-screen selection:bg-emerald-500/30 selection:text-sky-400">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/job/:id" element={<JobDetail />} />
        <Route path="/saved" element={<SavedJobs />} />
        
        {/* 404 Page (Optional but Recommended) */}
        <Route 
          path="*" 
          element={
            <div className="flex flex-col items-center justify-center h-[80vh] text-center">
              <h1 className="text-9xl font-extrabold text-slate-800">404</h1>
              <p className="text-sky-400 text-xl -mt-10 font-bold">Page Not Found</p>
              <a href="/" className="mt-5 px-6 py-2 bg-emerald-500 text-white rounded-xl">Go Home</a>
            </div>
          } 
        />
      </Routes>
    </div>
  );
};

export default AppRoutes;