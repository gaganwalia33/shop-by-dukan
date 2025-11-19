import { useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { shops } from '../data/shops';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import './ShopDetail.css';

const ShopDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  
  const shop = shops.find((s) => s.id === id);
  const shopProducts = products.filter((p) => p.shopId === id);

  if (!shop) {
    return <div>Shop not found</div>;
  }

  return (
    <div className="page">
      <Navbar />
      
      <div className="shop-detail">
        <div className="shop-detail-container">
          <div className="shop-detail-header">
            <img src={shop.image} alt={shop.name} className="shop-detail-image" />
            <div className="shop-detail-info">
              <h1 className="shop-detail-name">{shop.name}</h1>
              <p className="shop-detail-description">{shop.description}</p>
              <div className="shop-detail-meta">
                <span>⭐ {shop.rating} ({shop.reviews} reviews)</span>
                <span>📍 {shop.distance}</span>
                <span>📍 {shop.address}</span>
              </div>
            </div>
          </div>

          <h2 className="products-title">Available Products</h2>
          <div className="products-grid">
            {shopProducts.map((product) => (
              <div key={product.id} className="product-card">
                <img src={product.image} alt={product.name} className="product-image" />
                <div className="product-info">
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-description">{product.description}</p>
                  <div className="product-footer">
                    <span className="product-price">₹{product.price}</span>
                    <button 
                      className="add-to-cart-button"
                      onClick={() => addToCart(product)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default ShopDetail;
