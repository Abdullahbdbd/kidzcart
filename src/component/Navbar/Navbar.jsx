import React, { use } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../../provider/AuthProvider";
import "./Navbar.css";
import { toast } from "react-toastify";

const Navbar = () => {
  const { user, logOut, loading } = use(AuthContext);

  const handleLogOut = () => {
    logOut()
      .then(() => toast.success("Logged out successfully"))
      .catch((err) => toast.error(err.message));
  };

  const links = (
    <>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/about">About</NavLink>
      {
        user && <NavLink to="/profile">Profile</NavLink>
      }
    </>
  );

  return (
    <div className="navbar bg-gradient-to-r from-pink-100 via-orange-100 to-yellow-100 shadow-md px-8 sticky top-0 z-50">
      {/* Left side */}
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>

        <Link className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-red-400 via-yellow-400 to-green-300">
          KidzCart
        </Link>
      </div>

      {/* Center menu */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 space-x-4">{links}</ul>
      </div>

      {/* Right side (User info + loading) */}
      <div className="navbar-end flex items-center gap-3">
        {loading && <span className="loading loading-spinner text-warning"></span>}

        {!loading && user && (
          <img
            src={user.photoURL}
            alt="User Avatar"
            title={user.displayName}
            className="w-10 h-10 rounded-full hover:scale-105 transition-transform duration-300"
          />
        )}
        

        {!loading && user ? (
          <button
            onClick={handleLogOut}
            className="btn btn-outline btn-warning px-4 hover:bg-warning hover:text-white transition-all"
          >
            Log Out
          </button>
        ) : (
          <Link
            to="/login"
            className="btn btn-outline btn-warning px-4 hover:bg-warning hover:text-white transition-all"
          >
            Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
