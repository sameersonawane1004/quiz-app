import { Link, NavLink, useNavigate } from "react-router-dom";
import { logout } from "../utils/auth";

const Navbar = () => {
  const navigate = useNavigate();
  const handleLogout = () => {
    logout();
    navigate("/",{replace:true});
  };
  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link to="/home" className="flex items-center gap-2.5 group">
          {/* Logo Icon */}
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 shadow-md shadow-indigo-200 transition-transform duration-200 group-hover:scale-105">
            <svg
              className="h-6 w-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 12l2 2 4-4m5.618-4.016A11.955 
                                   11.955 0 0112 2.944a11.955 11.955 
                                   0 01-8.618 3.04A12.02 12.02 
                                   0 003 9c0 5.591 3.824 10.29 
                                   9 11.622C17.176 19.29 21 
                                   14.591 21 9c0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
          </div>

          {/* Logo Text */}
          <div className="flex flex-col leading-none">
            <span className="text-xl font-bold tracking-tight text-slate-900">
              Quiz<span className="text-indigo-600">App</span>
            </span>
            <span className="mt-1 text-[10px] font-medium uppercase tracking-widest text-slate-400">
              Test Your Knowledge
            </span>
          </div>
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-2">
          {/* Home */}
          <NavLink
            to="/home"
            className={({ isActive }) =>
              `rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                isActive
                  ? "bg-indigo-50 text-indigo-600"
                  : "text-slate-600 hover:bg-slate-50 hover:text-indigo-600"
              }`
            }
          >
            Home
          </NavLink>

          {/* Create Quiz */}
          <NavLink
            to="/create-quiz"
            className={({ isActive }) =>
              `flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                isActive
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                  : "bg-indigo-600 text-white shadow-sm hover:bg-indigo-700 hover:shadow-md"
              }`
            }
          >
            {/* Plus Icon */}
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 4v16m8-8H4"
              />
            </svg>
            Create Quiz
          </NavLink>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="
                        px-5 py-1.5
        rounded-lg
        bg-blue-600
        text-white
        font-semibold
        hover:bg-blue-700
        shadow-sm
        hover:shadow-md
        active:scale-95
        transition-all
        duration-200
                    "
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
