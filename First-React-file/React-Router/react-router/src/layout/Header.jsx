import { NavLink } from "react-router-dom";
const NavStyle = ({ isActive }) => {
  return {
    color: isActive ? "green" : "black",
  };
};
export const Header = () => {
  return (
    <header className="bg-white shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <h1 className="text-xl font-semibold text-gray-900">Header</h1>
          <nav aria-label="Main Navigation">
            <ul className="flex items-center space-x-6">
              <li>
                <NavLink to="/" className="text-gray-700 hover:text-blue-600">
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/about"
                  className="text-gray-700 hover:text-blue-600"
                  style={({ isActive }) => {
                    return { color: isActive ? "red" : "black" };
                  }}
                >
                  About
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/services"
                  className="text-gray-700 hover:text-blue-600"
                  style={NavStyle}
                >
                  Services
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/movie"
                  className="text-gray-700 hover:text-blue-600"
                  style={NavStyle}
                >
                  Movie
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/contact"
                  className="text-gray-700 hover:text-blue-600"
                  style={NavStyle}
                >
                  Contact
                </NavLink>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};
