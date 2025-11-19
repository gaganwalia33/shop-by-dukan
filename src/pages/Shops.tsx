import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import ShopCard from '../components/ShopCard';
import { shops } from '../data/shops';
import './Shops.css';

const Shops = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredShops = shops.filter((shop) => {
    const matchesSearch = shop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         shop.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || shop.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="page">
      <Navbar />
      
      <div className="shops-page">
        <div className="shops-container">
          <h1 className="shops-title">Browse Local Shops</h1>
          <p className="shops-subtitle">Discover amazing products from shops near you</p>
          
          <SearchBar 
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search shops, products, or categories..."
          />
          
          <CategoryFilter 
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
          
          <p className="shops-count">Showing {filteredShops.length} shops</p>
          
          <div className="shops-grid">
            {filteredShops.map((shop) => (
              <ShopCard key={shop.id} shop={shop} />
            ))}
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Shops;
