import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './Orders.css';

const Orders = () => {
  // Dummy order data
  const orders = [
    {
      id: 'ORD001',
      date: '2024-01-15',
      status: 'Delivered',
      total: 680,
      items: 3,
    },
    {
      id: 'ORD002',
      date: '2024-01-18',
      status: 'In Transit',
      total: 1299,
      items: 2,
    },
  ];

  return (
    <div className="page">
      <Navbar />
      
      <div className="orders-page">
        <div className="orders-container">
          <h1 className="orders-title">My Orders</h1>
          
          <div className="orders-list">
            {orders.map((order) => (
              <div key={order.id} className="order-card">
                <div className="order-header">
                  <div>
                    <h3 className="order-id">Order #{order.id}</h3>
                    <p className="order-date">Placed on {order.date}</p>
                  </div>
                  <span className={`order-status ${order.status.toLowerCase().replace(' ', '-')}`}>
                    {order.status}
                  </span>
                </div>
                
                <div className="order-details">
                  <p>Total: ₹{order.total}</p>
                  <p>Items: {order.items}</p>
                </div>
                
                <div className="order-tracking">
                  <h4>Track Your Order</h4>
                  <div className="map-embed">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.1234567890!2d77.1234567890123!3d28.1234567890123!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDA3JzI0LjQiTiA3N8KwMDcnMjQuNCJF!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                      width="100%"
                      height="250"
                      style={{ border: 0, borderRadius: '0.5rem' }}
                      allowFullScreen
                      loading="lazy"
                    />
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

export default Orders;
