import { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import FeaturedShops from '../components/FeaturedShops';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import ShopCard from '../components/ShopCard';
import Footer from '../components/Footer';
import { shops } from '../data/shops';
import './Index.css';

const Index = () => {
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
      <Hero />
      <FeaturedShops />
      
      <section id="shops" className="all-shops">
        <div className="all-shops-container">
          <div className="all-shops-header">
            <h2 className="all-shops-title">All Local Shops</h2>
            <p className="all-shops-subtitle">Browse by category and find what you love</p>
          </div>
          
          <SearchBar 
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search shops..."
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
      </section>
      
      <Footer />
    </div>
  );
};

export default Index;
