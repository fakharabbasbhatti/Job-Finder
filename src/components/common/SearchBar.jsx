import { useDispatch } from "react-redux";
import { setSearch } from "../../features/jobs/jobsSlice";
import { FaSearch } from "react-icons/fa";

const SearchBar = () => {
  const dispatch = useDispatch();

  return (
    /* Changed rounded-2xl to rounded-md */
    <div className="w-full max-w-2xl mx-auto flex items-center gap-3 px-5 py-3 rounded-md 
      /* Modern Border & Background */
      border border-emerald-500/20 bg-slate-800/40 backdrop-blur-sm shadow-lg 
      /* Focus Effect: Sky Blue Glow */
      focus-within:ring-2 focus-within:ring-sky-400/50 focus-within:border-sky-400 
      /* Smooth Transitions */
      transition-all duration-300 group">

      {/* Search Icon - Changes color on focus */}
      <FaSearch className="text-gray-400 group-focus-within:text-emerald-400 transition-colors" />

      {/* Input Field */}
      <input
        type="text"
        placeholder="Search jobs, companies..."
        onChange={(e) => dispatch(setSearch(e.target.value))}
        className="w-full bg-transparent outline-none text-gray-100 placeholder-gray-500 text-base"
      />

      {/* Decorative Gradient Line (Optional) */}
      <div className="hidden md:block h-6 w-[1px] bg-gray-700 mx-2"></div>
      
      <button className="hidden md:block text-xs font-bold uppercase tracking-wider text-emerald-500 hover:text-sky-400 transition-colors">
        Find
      </button>
    </div>
  );
};

export default SearchBar;