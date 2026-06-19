import {
  Link,
  useLocation,
} from "react-router-dom";

function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <h2>💰 Expense Tracker</h2>

      <div className="nav-links">
        <Link
          className={
            location.pathname === "/"
              ? "active-link"
              : ""
          }
          to="/"
        >
          Dashboard
        </Link>

        <Link
          className={
            location.pathname ===
            "/summary"
              ? "active-link"
              : ""
          }
          to="/summary"
        >
          Summary
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;