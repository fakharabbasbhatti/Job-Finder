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

  // 🔍 Filter Jobs Logic
  const filtered = jobs.filter((job) => {
    const matchSearch = job.title
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "all" ||
      job.category?.toLowerCase().includes(category.toLowerCase());

    return matchSearch && matchCategory;
  });

  // 📄 Pagination logic
  const indexOfLast = currentPage * jobsPerPage;
  const indexOfFirst = indexOfLast - jobsPerPage;
  const currentJobs = filtered.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filtered.length / jobsPerPage);

  return (
    <div className={darkMode ? "dark" : ""}>
      {/* Background with subtle gradient for depth */}
      <div className="min-h-screen bg-[#0f172a] dark:bg-[#020617] text-slate-200 transition-colors duration-500">

        <div className="max-w-7xl mx-auto px-6 py-10">

          {/* Search Section with glowing effect */}
          <div className="mb-12 relative">
            {/* Changed rounded-full to rounded-md */}
            <div className="absolute inset-0 bg-sky-500/5 blur-3xl rounded-md"></div>
            <SearchBar />
          </div>

          {/* Main Layout Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">

            {/* Sidebar / Filters */}
            <div className="lg:col-span-1">
              <div className="lg:sticky lg:top-28">
                <Filters />
                
                {/* Visual Hint for Users - Changed rounded-2xl to rounded-md */}
                <div className="mt-6 p-4 rounded-md border border-sky-500/10 bg-sky-500/5">
                  <p className="text-xs text-sky-400 font-medium">
                    Pro Tip: Use filters to narrow down your dream job search!
                  </p>
                </div>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="lg:col-span-3">

              {/* Loader with spacing */}
              {loading ? (
                <div className="flex justify-center items-center h-64">
                  <Loader />
                </div>
              ) : (
                <>
                  {/* Empty State */}
                  {currentJobs.length === 0 ? (
                    /* Changed rounded-3xl to rounded-md */
                    <div className="text-center py-32 bg-slate-900/20 rounded-md border border-dashed border-slate-700">
                      <span className="text-5xl mb-4 block">🔍</span>
                      <h3 className="text-xl font-bold text-white">No jobs found</h3>
                      <p className="text-slate-400 mt-2">Try adjusting your search or filters.</p>
                    </div>
                  ) : (
                    <>
                      {/* Jobs Grid - Improved Spacing */}
                      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {currentJobs.map((job) => (
                          <JobCard key={job.id} job={job} />
                        ))}
                      </div>

                      {/* Pagination Styling */}
                      <div className="mt-16 flex justify-center border-t border-slate-800 pt-8">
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