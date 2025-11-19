import heroImage from '../assets/hero-shop.jpg';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Shop Local, Support Your Community
          </h1>
          <p className="hero-subtitle">
            Discover amazing products from nearby shops and get them delivered to your doorstep
          </p>
          <a href="#shops" className="hero-button">
            Browse Shops
          </a>
        </div>
        <div className="hero-image">
          <img src={heroImage} alt="Local shop" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
