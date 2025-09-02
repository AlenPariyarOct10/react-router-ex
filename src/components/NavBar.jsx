import { NavLink } from "react-router-dom";

const NavBar = () => {
  return (
    <div className="p-4 bg-red-600 flex justify-center font-bold text-white">
      <ul className="flex w-[30%] justify-around">
        <li>
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "bg-red-500 p-4" : "p-4"
            }
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive ? "bg-red-500 p-4" : "p-4"
            }
          >
            Contact
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? "bg-red-500 p-4" : "p-4"
            }
          >
            About
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/xyz"
            className={({ isActive }) =>
              isActive ? "bg-red-500 p-4" : "p-4"
            }
          >
            404
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default NavBar;