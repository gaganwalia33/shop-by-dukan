import { Link } from 'react-router-dom';
import { Shop } from '../data/shops';
import './ShopCard.css';

interface ShopCardProps {
  shop: Shop;
}

const ShopCard = ({ shop }: ShopCardProps) => {
  return (
    <Link to={`/shop/${shop.id}`} className="shop-card">
      <div className="shop-image">
        <img src={shop.image} alt={shop.name} />
      </div>
      <div className="shop-details">
        <h3 className="shop-name">{shop.name}</h3>
        <p className="shop-description">{shop.description}</p>
        <div className="shop-info">
          <span className="shop-rating">⭐ {shop.rating}</span>
          <span className="shop-reviews">({shop.reviews} reviews)</span>
          <span className="shop-distance">📍 {shop.distance}</span>
        </div>
      </div>
    </Link>
  );
};

export default ShopCard;
