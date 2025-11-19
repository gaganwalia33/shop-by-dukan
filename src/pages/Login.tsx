import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './Login.css';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Login logic would go here
    alert('Login functionality not available.');
  };

  const handleGoogleLogin = () => {
    // Google login logic would go here
    alert('Google login functionality not available.');
  };

  return (
    <div className="page">
      <Navbar />
      
      <div className="auth-page">
        <div className="auth-container">
          <h1 className="auth-title">Welcome Back</h1>
          <p className="auth-subtitle">Login to your account</p>
          
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <button type="submit" className="auth-button">
              Login
            </button>
          </form>
          
          <div className="auth-divider">
            <span>or</span>
          </div>
          
          <button onClick={handleGoogleLogin} className="google-button">
            <span>🔍</span>
            Continue with Google
          </button>
          
          <p className="auth-link">
            Don't have an account? <Link to="/signup">Sign Up</Link>
          </p>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Login;
