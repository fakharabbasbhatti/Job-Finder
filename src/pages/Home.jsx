import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchJobs } from "../features/jobs/jobsSlice";

import JobCard from "../components/jobs/JobCard";
import SearchBar from "../components/common/SearchBar";
import Filters from "../components/jobs/Filters";
import Pagination from "../components/jobs/Pagination";
import Loader from "../components/common/Loader";

const Home = () => {
  const dispatch = useDispatch();

  const {
    jobs,
    loading,
    search,
    category,
    currentPage,
    jobsPerPage,
    darkMode,
  } = useSelector((state) => state.jobs);

  useEffect(() => {
    dispatch(fetchJobs());
  }, [dispatch]);

  // 🔍 Filter Jobs
  const filtered = jobs.filter((job) => {
    const matchSearch = job.title
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "all" ||
      job.category?.toLowerCase().includes(category);

    return matchSearch && matchCategory;
  });

  // 📄 Pagination logic
  const indexOfLast = currentPage * jobsPerPage;
  const indexOfFirst = indexOfLast - jobsPerPage;
  const currentJobs = filtered.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filtered.length / jobsPerPage);

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">

        <div className="max-w-7xl mx-auto px-4 py-6">

          {/* Search */}
          <div className="mb-6">
            <SearchBar />
          </div>

          {/* Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="lg:sticky lg:top-20">
                <Filters />
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">

              {/* Loader */}
              {loading ? (
                <Loader />
              ) : (
                <>
                  {/* Empty State */}
                  {currentJobs.length === 0 ? (
                    <div className="text-center py-20 text-gray-500">
                      No jobs found 😕
                    </div>
                  ) : (
                    <>
                      {/* Jobs Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                        {currentJobs.map((job) => (
                          <JobCard key={job.id} job={job} />
                        ))}
                      </div>

                      {/* Pagination */}
                      <div className="mt-8 flex justify-center">
                        <Pagination
                          totalPages={totalPages}
                          currentPage={currentPage}
                        />
                      </div>
                    </>
                  )}
                </>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;