import { shops } from '../data/shops';
import ShopCard from './ShopCard';
import './FeaturedShops.css';

const FeaturedShops = () => {
  const featuredShops = shops.filter(shop => shop.featured);

  return (
    <section className="featured-shops">
      <div className="featured-container">
        <div className="featured-header">
          <h2 className="featured-title">Featured This Week</h2>
          <h3 className="featured-subtitle">Must-Visit Shops</h3>
          <p className="featured-description">Curated picks from our community</p>
        </div>
        
        <div className="shops-grid">
          {featuredShops.map((shop) => (
            <ShopCard key={shop.id} shop={shop} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedShops;
