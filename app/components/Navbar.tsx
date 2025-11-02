import { NavLink } from "react-router";

export default function Navbar() {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <NavLink to="/" className="flex items-center space-x-2 group">
            <span className="text-2xl font-bold text-white">
              Rest{" "}
              <span className="text-yellow-300 group-hover:text-yellow-200 transition-colors">
                Explorer
              </span>
            </span>
          </NavLink>

          <nav className="flex items-center space-x-1">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-white text-blue-600 shadow-md"
                    : "text-white hover:bg-white/10 hover:shadow-sm"
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/countries"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-white text-blue-600 shadow-md"
                    : "text-white hover:bg-white/10 hover:shadow-sm"
                }`
              }
            >
              Countries
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-white text-blue-600 shadow-md"
                    : "text-white hover:bg-white/10 hover:shadow-sm"
                }`
              }
            >
              About
            </NavLink>
          </nav>
        </div>
      </div>
    </div>
  );
}
