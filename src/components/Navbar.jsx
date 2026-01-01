import { Link } from "react-router-dom";
import "./Navbar.css"

function Navbar() {
  return (
    <header className="header">
      <h1 className="header-title">E-Commerce Mock App</h1>
      <nav className="navbar">
        <ul className="nav-list">
            <li className="nav-item"><Link to="/" className="nav-link">Home</Link></li>
            <li className="nav-item"><Link to="/cart" className="nav-link">Cart</Link></li>
            <li className="nav-item"><Link to="/checkout" className="nav-link">Checkout</Link></li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
