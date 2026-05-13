import { useSelector, useDispatch } from "react-redux";
import { removeJob } from "../features/jobs/jobsSlice";
import { FaTrash } from "react-icons/fa";
import { Link } from "react-router-dom";

const SavedJobs = () => {
  const { savedJobs } = useSelector((state) => state.jobs);
  const dispatch = useDispatch();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white p-6">

      <div className="max-w-5xl mx-auto">

        {/* Title */}
        <h1 className="text-2xl font-bold mb-6">
          Saved Jobs ❤️
        </h1>

        {/* Empty State */}
        {savedJobs.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            No saved jobs yet 😕
          </div>
        ) : (
          <div className="space-y-4">

            {savedJobs.map((job) => (
              <div
                key={job.id}
                className="flex items-center justify-between p-4 rounded-xl 
                border bg-white dark:bg-gray-800 shadow-sm 
                hover:shadow-md transition"
              >

                {/* Left side */}
                <div>
                  <h2 className="font-semibold text-gray-800 dark:text-white">
                    {job.title}
                  </h2>

                  <p className="text-sm text-gray-500">
                    {job.company_name}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3">

                  {/* View */}
                  <Link
                    to={`/job/${job.id}`}
                    className="text-sm text-orange-500 hover:text-orange-600"
                  >
                    View
                  </Link>

                  {/* Remove */}
                  <button
                    onClick={() => dispatch(removeJob(job.id))}
                    className="flex items-center gap-1 px-3 py-2 rounded-lg 
                    bg-red-100 text-red-600 hover:bg-red-200 transition"
                  >
                    <FaTrash />
                    Remove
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