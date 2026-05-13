import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaBuilding, FaArrowLeft } from "react-icons/fa";

const JobDetail = () => {
  const { id } = useParams();
  const { jobs } = useSelector((state) => state.jobs);

  const job = jobs.find((j) => j.id === Number(id));

  if (!job)
    return (
      <div className="p-10 text-center text-gray-500">
        Job not found 😕
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white p-6">

      <div className="max-w-4xl mx-auto">

        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-orange-500 hover:text-orange-600 mb-6"
        >
          <FaArrowLeft />
          Back to Jobs
        </Link>

        {/* Main Card */}
        <div className="p-6 rounded-2xl border bg-white dark:bg-gray-800 shadow-sm">

          {/* Title */}
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
            {job.title}
          </h1>

          {/* Company */}
          <div className="flex items-center gap-2 mt-2 text-gray-500">
            <FaBuilding className="text-gray-400" />
            {job.company_name}
          </div>

          {/* Tags */}
          <div className="flex gap-2 mt-4 flex-wrap">
            <span className="text-xs px-3 py-1 bg-green-100 text-green-700 rounded-full">
              Remote
            </span>
            <span className="text-xs px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
              Full-time
            </span>
            <span className="text-xs px-3 py-1 bg-orange-100 text-orange-700 rounded-full">
              Urgent Hire
            </span>
          </div>

          {/* Description */}
          <div className="mt-6 text-gray-600 dark:text-gray-300 leading-relaxed">
            {job.description}
          </div>

          {/* Apply Button Section */}
          <div className="mt-8 flex flex-col sm:flex-row gap-3">

            <button className="px-5 py-2 rounded-lg bg-orange-500 text-white hover:bg-orange-600 transition">
              Apply Now
            </button>

            <button className="px-5 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-white">
              Save Job
            </button>

          </div>

        </div>
      </div>
    </div>
  );
};

export default JobDetail;