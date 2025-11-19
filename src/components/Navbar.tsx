import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const { getCartCount } = useCart();
  const cartCount = getCartCount();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          Dukaan
        </Link>
        
        <div className="navbar-menu">
          <Link to="/shops" className="navbar-link">Category</Link>
          <Link to="/contact" className="navbar-link">Contact</Link>
          <Link to="/about" className="navbar-link">About Us</Link>
        </div>
        
        <div className="navbar-actions">
          <Link to="/cart" className="navbar-cart">
            <span className="cart-icon">🛒</span>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>
          <Link to="/login" className="navbar-button">Login / Sign Up</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
