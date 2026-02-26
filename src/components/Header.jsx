import { Link } from "react-router-dom";

function Header() {
  return (
    <header>
      <h2>Creator Platform</h2>
      <nav>
        <Link to="/">Home</Link> | 
        <Link to="/login">Login</Link> | 
        <Link to="/register">Register</Link> | 
        <Link to="/dashboard">Dashboard</Link>
      </nav>
    </header>
  );
}

export default Header;