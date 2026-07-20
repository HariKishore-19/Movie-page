import { Link } from "react-router-dom";
import "../Css/NavBar.css"

function NavBar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/" className="navbar-logo">Kishore's Movie App</Link>
      </div>
      <div className="navbar-links">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/Favorite" className="nav-link">Favorite</Link>
      </div>
    </nav>
  );
}

export default NavBar