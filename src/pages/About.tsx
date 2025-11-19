import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './About.css';

const About = () => {
  return (
    <div className="page">
      <Navbar />
      
      <div className="about-page">
        <div className="about-container">
          <h1 className="about-title">About Dukaan</h1>
          
          <div className="about-content">
            <section className="about-section">
              <h2>Our Mission</h2>
              <p>
                At Dukaan, we believe in the power of local businesses. Our mission is to bridge 
                the gap between neighborhood shops and modern consumers by providing a seamless 
                online shopping experience that supports local communities.
              </p>
            </section>
            
            <section className="about-section">
              <h2>What We Do</h2>
              <p>
                We help local shopkeepers establish their online presence and reach more customers. 
                From fresh produce to fashion, electronics to handmade crafts, we bring the best 
                of local shopping to your fingertips.
              </p>
            </section>
            
            <section className="about-section">
              <h2>Why Choose Dukaan</h2>
              <ul className="feature-list">
                <li>✓ Support local businesses in your community</li>
                <li>✓ Fresh products delivered from nearby stores</li>
                <li>✓ Personalized service from shopkeepers you know</li>
                <li>✓ Quick delivery times</li>
                <li>✓ Secure payment options</li>
              </ul>
            </section>
            
            <section className="about-section">
              <h2>Join Our Community</h2>
              <p>
                Whether you're a shopper looking for quality local products or a shopkeeper 
                wanting to expand your business online, Dukaan is here to help you succeed.
              </p>
            </section>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default About;
