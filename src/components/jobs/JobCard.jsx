import { FaMapMarkerAlt, FaRegBookmark, FaBookmark } from "react-icons/fa";
import { Link } from "react-router-dom";

const JobCard = ({ job, isSaved, handleSave }) => {
  return (
    /* Changed rounded-xl to rounded-md */
    <div className="group relative bg-slate-900/40 backdrop-blur-md border border-emerald-500/10 p-6 rounded-md 
      hover:border-emerald-500/40 hover:shadow-[0_10px_30px_-15px_rgba(16,185,129,0.3)] 
      transition-all duration-500">
      
      {/* Save Button */}
      <button 
        onClick={() => handleSave(job)}
        className="absolute top-5 right-5 text-xl transition-transform active:scale-125"
      >
        {isSaved ? (
          <FaBookmark className="text-emerald-500 shadow-sm" />
        ) : (
          <FaRegBookmark className="text-gray-500 hover:text-sky-400" />
        )}
      </button>

      {/* Badge: Job Type - Changed rounded-full to rounded-md */}
      <span className="inline-block px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-4">
        {job.type || "Full Time"}
      </span>

      {/* Content */}
      <h3 className="text-xl font-bold text-white group-hover:text-sky-400 transition-colors duration-300">
        {job.title}
      </h3>
      
      <p className="text-gray-400 text-sm mt-1 mb-4 flex items-center gap-1">
        <span className="text-emerald-500/80 font-medium">{job.company}</span> 
        <span className="text-gray-600 px-1">•</span>
        <span className="flex items-center gap-1"><FaMapMarkerAlt className="text-xs" /> {job.location}</span>
      </p>

      {/* Salary & Details Row */}
      <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-800">
        <div>
          <p className="text-xs text-gray-500 uppercase font-semibold">Salary</p>
          <p className="text-white font-bold">{job.salary || "$40k - $60k"}</p>
        </div>

        <Link 
          to={`/job/${job.id}`}
          className="px-5 py-2 bg-sky-500 hover:bg-emerald-500 text-white text-sm font-bold rounded-md transition-all duration-300 shadow-lg shadow-sky-500/20"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default JobCard;