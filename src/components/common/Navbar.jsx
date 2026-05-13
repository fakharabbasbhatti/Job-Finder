import { Link, useLocation } from "react-router-dom";
import { FaBriefcase, FaMoon } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { toggleDarkMode } from "../../features/jobs/jobsSlice";

const Navbar = () => {
  const dispatch = useDispatch();
  const location = useLocation();

  // Updated Dynamic Classes for Green/Sky Theme
  const navLinkClass = (path) =>
    `relative px-3 py-2 rounded-md font-medium transition-all duration-300 
    ${
      location.pathname === path
        ? "text-sky-400" 
        : "text-gray-300 hover:text-emerald-400"
    }`;

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-slate-900/80 border-b border-emerald-500/20 shadow-xl">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo - Green Icon with Sky Text */}
        <Link to="/" className="flex items-center gap-2 font-extrabold text-2xl group">
          <div className="p-2 bg-emerald-500/10 rounded-lg group-hover:bg-emerald-500/20 transition-colors">
            <FaBriefcase className="text-emerald-500" />
          </div>
          <span className="tracking-tight text-white">
            Job<span className="text-sky-400">Finder</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-8">
          <Link to="/" className={navLinkClass("/")}>
            Home
            {location.pathname === "/" && (
              <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-gradient-to-r from-emerald-500 to-sky-500 rounded-full"></span>
            )}
          </Link>

          <Link to="/saved" className={navLinkClass("/saved")}>
            Saved
            {location.pathname === "/saved" && (
              <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-gradient-to-r from-emerald-500 to-sky-500 rounded-full"></span>
            )}
          </Link>

          
        </div>
      </div>
    </nav>
  );
};

export default Navbar;