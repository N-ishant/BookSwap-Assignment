import { Link, useNavigate } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h2 className="logo">BookSwap</h2>
      <ul>
        <li>
          <Link to="/">Dashboard</Link>
        </li>
        {token && (
          <li>
            <Link to="/mybooks">My Books</Link>
          </li>
        )}
        {token && (
          <li>
            <Link to="/requests">Requests</Link>
          </li>
        )}
        {!token && (
          <li>
            <Link to="/login">Login</Link>
          </li>
        )}
        {!token && (
          <li>
            <Link to="/signup">Signup</Link>
          </li>
        )}
        {token && (
          <li>
            <button onClick={handleLogout}>Logout</button>
          </li>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;