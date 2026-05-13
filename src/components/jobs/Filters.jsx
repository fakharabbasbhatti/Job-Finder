import { useDispatch, useSelector } from "react-redux";
import { setCategory } from "../../features/jobs/jobsSlice";

const Filters = () => {
  const dispatch = useDispatch();
  // Hum current category le rahe hain taaki pta chale konsi selected hai
  const { category: activeCategory } = useSelector((state) => state.jobs);

  const categories = ["all", "software", "design", "marketing"];

  return (
    <div className="w-full max-w-xs p-6 bg-slate-900/50 backdrop-blur-md border border-emerald-500/20 rounded-2xl shadow-xl">
      
      {/* Title with Sky Blue underline accent */}
      <div className="mb-6">
        <h2 className="text-xl font-extrabold text-white tracking-tight">
          Category
        </h2>
        <div className="h-1 w-10 bg-sky-400 rounded-full mt-1"></div>
      </div>

      {/* Buttons */}
      <div className="flex flex-col gap-3">
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          
          return (
            <button
              key={cat}
              onClick={() => dispatch(setCategory(cat))}
              className={`w-full text-left px-5 py-3 rounded-xl text-sm font-semibold capitalize
                transition-all duration-300 border
                ${
                  isActive
                    ? "bg-emerald-500 text-white border-emerald-400 shadow-[0_5px_15px_rgba(16,185,129,0.2)] scale-[1.02]"
                    : "bg-slate-800/40 text-gray-400 border-transparent hover:border-sky-400 hover:text-sky-400"
                }`}
            >
              <div className="flex justify-between items-center">
                {cat}
                {isActive && (
                  <span className="w-2 h-2 rounded-full bg-white shadow-[0_0_8px_white]"></span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Filters;