import { useDispatch } from "react-redux";
import { setSearch } from "../../features/jobs/jobsSlice";
import { FaSearch } from "react-icons/fa";

const SearchBar = () => {
  const dispatch = useDispatch();

  return (
    <div className="w-full max-w-2xl mx-auto flex items-center gap-3 px-4 py-2 rounded-xl 
      border border-gray-300 bg-white shadow-sm 
      focus-within:ring-2 focus-within:ring-orange-400 focus-within:border-orange-400 
      transition-all duration-300">

      {/* Search Icon */}
      <FaSearch className="text-gray-400 text-sm" />

      {/* Input Field */}
      <input
        type="text"
        placeholder="Search jobs, companies..."
        onChange={(e) => dispatch(setSearch(e.target.value))}
        className="w-full bg-transparent outline-none text-gray-700 placeholder-gray-400 text-sm"
      />
    </div>
  );
};

export default SearchBar;