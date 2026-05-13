import { useDispatch } from "react-redux";
import { setPage } from "../../features/jobs/jobsSlice";

const Pagination = ({ totalPages, currentPage = 1 }) => {
  const dispatch = useDispatch();

  return (
    <div className="flex flex-wrap justify-center items-center gap-3 mt-10 mb-6">
      
      {[...Array(totalPages)].map((_, i) => {
        const page = i + 1;
        const isActive = page === currentPage;

        return (
          <button
            key={i}
            onClick={() => dispatch(setPage(page))}
            /* Changed rounded-xl to rounded-md */
            className={`relative px-5 py-2.5 rounded-md text-sm font-bold transition-all duration-300 transform
              ${
                isActive
                  ? "bg-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.4)] scale-110 z-10"
                  : "bg-slate-800/50 text-gray-400 border border-emerald-500/10 hover:border-sky-400 hover:text-sky-400 hover:bg-sky-400/5"
              }`}
          >
            {/* Active page indicator dot - Changed rounded-full to rounded-md */}
            {isActive && (
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-md bg-sky-400 opacity-75"></span>
                <span className="relative inline-flex rounded-md h-3 w-3 bg-sky-500"></span>
              </span>
            )}
            
            {page}
          </button>
        );
      })}

    </div>
  );
};

export default Pagination;