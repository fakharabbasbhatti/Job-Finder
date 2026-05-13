import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaBuilding, FaArrowLeft, FaGlobe, FaBriefcase, FaBolt } from "react-icons/fa";

const JobDetail = () => {
  const { id } = useParams();
  const { jobs } = useSelector((state) => state.jobs);

  const job = jobs.find((j) => j.id === Number(id));

  if (!job)
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#020617] text-slate-400">
        <div className="text-center">
          <span className="text-6xl block mb-4">😕</span>
          <p className="text-xl">Job details not found</p>
          <Link to="/" className="text-sky-400 mt-4 inline-block hover:underline">Return Home</Link>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 p-6 transition-colors duration-500">
      <div className="max-w-4xl mx-auto">
        
        {/* Back Button - Sky Blue Theme */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-sky-400 hover:text-emerald-400 mb-8 transition-colors group"
        >
          <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
          Back to Career Listings
        </Link>

        {/* Main Card with Glassmorphism - Changed rounded-3xl to rounded-md */}
        <div className="p-8 rounded-md border border-emerald-500/10 bg-slate-900/40 backdrop-blur-xl shadow-2xl relative overflow-hidden">
          
          {/* Background Decorative Glow - Changed rounded-full to rounded-md */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-emerald-500/10 blur-[80px] rounded-md"></div>

          <div className="relative z-10">
            {/* Title & Company */}
            <h1 className="text-4xl font-extrabold text-white tracking-tight">
              {job.title}
            </h1>
            
            <div className="flex items-center gap-3 mt-4 text-emerald-400 font-medium text-lg">
              {/* Changed rounded-lg to rounded-md */}
              <div className="p-2 bg-emerald-500/10 rounded-md">
                <FaBuilding />
              </div>
              {job.company_name}
            </div>

            {/* Modern Tags - All rounded-lg changed to rounded-md */}
            <div className="flex gap-3 mt-6 flex-wrap">
              <span className="flex items-center gap-1.5 text-[11px] font-bold px-3 py-1.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-md uppercase tracking-wider">
                <FaGlobe className="text-xs" /> Remote
              </span>
              <span className="flex items-center gap-1.5 text-[11px] font-bold px-3 py-1.5 bg-sky-500/10 text-sky-400 border border-sky-500/20 rounded-md uppercase tracking-wider">
                <FaBriefcase className="text-xs" /> Full-time
              </span>
              <span className="flex items-center gap-1.5 text-[11px] font-bold px-3 py-1.5 bg-amber-500/10 text-amber-500 border border-amber-500/20 rounded-md uppercase tracking-wider">
                <FaBolt className="text-xs" /> Urgent Hire
              </span>
            </div>

            {/* Description Section */}
            <div className="mt-10">
              <h3 className="text-white font-bold text-lg mb-4 border-b border-slate-800 pb-2">About the Role</h3>
              <div className="text-slate-400 leading-relaxed text-lg whitespace-pre-line">
                {job.description}
              </div>
            </div>

            {/* Action Buttons - All rounded-2xl changed to rounded-md */}
            <div className="mt-12 flex flex-col sm:flex-row gap-4">
              <button className="flex-1 px-8 py-4 rounded-md bg-emerald-500 text-white font-bold hover:bg-emerald-400 hover:shadow-[0_10px_20px_-10px_rgba(16,185,129,0.5)] transition-all duration-300 transform hover:-translate-y-1">
                Apply for this Position
              </button>

              <button className="px-8 py-4 rounded-md bg-slate-800 text-slate-300 font-bold border border-slate-700 hover:bg-slate-700 hover:text-white transition-all duration-300">
                Save for Later
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetail;