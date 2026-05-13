import { Link, useLocation } from "react-router-dom";
import { FaBriefcase, FaMoon } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { toggleDarkMode } from "../../features/jobs/jobsSlice";

const Navbar = () => {
  const dispatch = useDispatch();
  const location = useLocation();

  const navLinkClass = (path) =>
    `relative px-3 py-2 rounded-md transition duration-300 
    ${
      location.pathname === path
        ? "text-orange-400"
        : "text-gray-300 hover:text-white"
    }`;

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-lg bg-black/70 border-b border-gray-700 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
        
        {/* Logo */}
        <h1 className="flex items-center gap-2 font-bold text-2xl text-white">
          <FaBriefcase className="text-orange-500" />
          <span className="tracking-wide">JobFinder</span>
        </h1>

        {/* Links */}
        <div className="flex items-center gap-6">
          <Link to="/" className={navLinkClass("/")}>
            Home
            {location.pathname === "/" && (
              <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-orange-500 rounded-full"></span>
            )}
          </Link>

          <Link to="/saved" className={navLinkClass("/saved")}>
            Saved
            {location.pathname === "/saved" && (
              <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-orange-500 rounded-full"></span>
            )}
          </Link>

          {/* Dark Mode Button */}
          <button
            onClick={() => dispatch(toggleDarkMode())}
            className="bg-gray-800 hover:bg-orange-500 transition duration-300 p-2 rounded-full shadow-md"
          >
            <FaMoon className="text-white" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;