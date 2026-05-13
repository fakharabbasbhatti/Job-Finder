import { useDispatch } from "react-redux";
import { saveJob } from "../../features/jobs/jobsSlice";
import { FaHeart, FaBuilding } from "react-icons/fa";
import { Link } from "react-router-dom";

const JobCard = ({ job }) => {
  const dispatch = useDispatch();

  return (
    <div
      data-aos="fade-up"
      className="group p-5 rounded-2xl border border-gray-200 dark:border-gray-700 
      bg-white dark:bg-gray-800 shadow-sm 
      hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      {/* Title */}
      <h2 className="text-lg font-semibold text-gray-800 dark:text-white group-hover:text-orange-500 transition">
        {job.title}
      </h2>

      {/* Company */}
      <div className="flex items-center gap-2 mt-1 text-gray-500 text-sm">
        <FaBuilding className="text-gray-400" />
        {job.company_name}
      </div>

      {/* Tags */}
      <div className="flex gap-2 mt-3 flex-wrap">
        <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full">
          Remote
        </span>
        <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
          Full-time
        </span>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-5">

        {/* Salary */}
        <span className="text-sm font-semibold text-orange-500">
          $60k - $100k
        </span>

        <div className="flex items-center gap-3">

          {/* View Link */}
          <Link
            to={`/job/${job.id}`}
            className="text-sm text-orange-500 hover:text-orange-600 transition"
          >
            View →
          </Link>

          {/* Save Button */}
          <button
            onClick={() => dispatch(saveJob(job))}
            className="flex items-center gap-2 px-3 py-2 rounded-lg 
            bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-white 
            hover:bg-red-100 hover:text-red-500 transition-all duration-300"
          >
            <FaHeart className="text-red-500 group-hover:scale-110 transition" />
            Save
          </button>

        </div>
      </div>
    </div>
  );
};

export default JobCard;