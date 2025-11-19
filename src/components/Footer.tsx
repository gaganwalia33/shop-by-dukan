import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3 className="footer-title">Dukaan</h3>
          <p className="footer-description">
            Connecting local businesses with customers
          </p>
        </div>
        
        <div className="footer-section">
          <h4 className="footer-heading">Quick Links</h4>
          <Link to="/shops" className="footer-link">Browse Shops</Link>
          <Link to="/about" className="footer-link">About Us</Link>
          <Link to="/contact" className="footer-link">Contact</Link>
        </div>
        
        <div className="footer-section">
          <h4 className="footer-heading">Categories</h4>
          <Link to="/shops?category=food" className="footer-link">Food & Beverages</Link>
          <Link to="/shops?category=clothing" className="footer-link">Clothing</Link>
          <Link to="/shops?category=electronics" className="footer-link">Electronics</Link>
        </div>
        
        <div className="footer-section">
          <h4 className="footer-heading">Support</h4>
          <Link to="/orders" className="footer-link">Track Orders</Link>
          <Link to="/login" className="footer-link">My Account</Link>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2024 Dukaan. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
