import { useSelector, useDispatch } from "react-redux";
import { removeJob } from "../features/jobs/jobsSlice";
import { FaTrash, FaExternalLinkAlt, FaRegHeart } from "react-icons/fa";
import { Link } from "react-router-dom";

const SavedJobs = () => {
  const { savedJobs } = useSelector((state) => state.jobs);
  const dispatch = useDispatch();

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 p-6 transition-colors duration-500">
      <div className="max-w-5xl mx-auto">
        
        {/* Title with Emerald Accent */}
        <div className="flex items-center gap-3 mb-10">
          {/* Changed rounded-2xl to rounded-md */}
          <div className="p-3 bg-emerald-500/10 rounded-md">
            <FaRegHeart className="text-emerald-500 text-2xl" />
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Saved <span className="text-sky-400">Opportunities</span>
          </h1>
        </div>

        {/* Empty State - Modernized */}
        {savedJobs.length === 0 ? (
          /* Changed rounded-3xl to rounded-md */
          <div className="text-center py-24 bg-slate-900/40 rounded-md border border-dashed border-slate-700">
            <div className="text-5xl mb-4">📂</div>
            <h3 className="text-xl font-semibold text-slate-300">Your list is empty</h3>
            <p className="text-slate-500 mt-2">Start saving jobs that match your skills!</p>
            {/* Changed rounded-xl to rounded-md */}
            <Link to="/" className="mt-6 inline-block px-6 py-2 bg-sky-500 text-white rounded-md font-bold hover:bg-emerald-500 transition-all">
              Browse Jobs
            </Link>
          </div>
        ) : (
          <div className="grid gap-4">
            {savedJobs.map((job) => (
              <div
                key={job.id}
                /* Changed rounded-2xl to rounded-md */
                className="group flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 rounded-md 
                border border-emerald-500/10 bg-slate-900/40 backdrop-blur-md
                hover:border-sky-400/30 hover:bg-slate-800/60 transition-all duration-300 shadow-lg"
              >
                {/* Left side - Job Info */}
                <div className="flex gap-4 items-center">
                  {/* Changed rounded-full to rounded-md */}
                  <div className="w-2 h-10 bg-emerald-500 rounded-md group-hover:bg-sky-400 transition-colors"></div>
                  <div>
                    <h2 className="text-lg font-bold text-white group-hover:text-sky-400 transition-colors">
                      {job.title}
                    </h2>
                    <p className="text-sm text-slate-400 font-medium">
                      {job.company_name}
                    </p>
                  </div>
                </div>

                {/* Actions Section */}
                <div className="flex items-center gap-4 mt-4 sm:mt-0 w-full sm:w-auto justify-between sm:justify-end">
                  
                  {/* View Details Link */}
                  <Link
                    to={`/job/${job.id}`}
                    className="flex items-center gap-2 text-sm font-bold text-sky-400 hover:text-emerald-400 transition-colors"
                  >
                    Details <FaExternalLinkAlt className="text-xs" />
                  </Link>

                  {/* Remove Button - Changed rounded-xl to rounded-md */}
                  <button
                    onClick={() => dispatch(removeJob(job.id))}
                    className="flex items-center gap-2 px-4 py-2 rounded-md 
                    bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition-all duration-300 text-sm font-bold"
                  >
                    <FaTrash className="text-xs" />
                    <span>Remove</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SavedJobs;