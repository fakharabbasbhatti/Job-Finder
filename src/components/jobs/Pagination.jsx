import { useDispatch } from "react-redux";
import { setPage } from "../../features/jobs/jobsSlice";

const Pagination = ({ totalPages, currentPage = 1 }) => {
  const dispatch = useDispatch();

  return (
    <div className="flex flex-wrap justify-center items-center gap-2 mt-6">

      {/* Pages */}
      {[...Array(totalPages)].map((_, i) => {
        const page = i + 1;
        const isActive = page === currentPage;

        return (
          <button
            key={i}
            onClick={() => dispatch(setPage(page))}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300
              ${
                isActive
                  ? "bg-orange-500 text-white shadow-md scale-105"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-white hover:bg-orange-500 hover:text-white"
              }`}
          >
            {page}
          </button>
        );
      })}

    </div>
  );
};

export default Pagination;