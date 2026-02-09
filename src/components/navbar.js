import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthContext from "../context/AuthContext";

//Navbar Component//
function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  // Handle user logout
  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar navbar-dark bg-dark navbar-expand-lg">
      <div className="container">
        <Link className="navbar-brand" to="/">
          Account Management App
        </Link>

        {/* Navigation Links */}
        <ul className="navbar-nav ms-auto">
          {!user ? (
            <>
              <li className="nav-item">
                <Link className="nav-link" to="/">
                  Login
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/register">
                  Register
                </Link>
              </li>
            </>
          ) : (
            // Show Accounts/Logout if user is logged in
            <>
              <li className="nav-item">
                <Link className="nav-link btn btn-outline-success" to="/accounts">
                  Accounts
                </Link>
              </li>
              <li className="nav-item">
                <button
                  className="btn btn-danger btn-sm ms-2 py-2"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
