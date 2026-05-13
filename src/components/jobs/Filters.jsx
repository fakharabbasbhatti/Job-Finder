import { useDispatch } from "react-redux";
import { setCategory } from "../../features/jobs/jobsSlice";

const Filters = () => {
  const dispatch = useDispatch();

  const categories = ["all", "software", "design", "marketing"];

  return (
    <div className="w-full max-w-xs p-5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm">
      
      {/* Title */}
      <h2 className="text-lg font-bold text-gray-800 dark:text-white mb-4">
        Category
      </h2>

      {/* Buttons */}
      <div className="flex flex-col gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => dispatch(setCategory(cat))}
            className="w-full text-left px-4 py-2 rounded-lg text-sm font-medium capitalize
              bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200
              hover:bg-orange-500 hover:text-white
              transition-all duration-300"
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Filters;