export interface Product {
  id: string;
  shopId: string;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
  stock: number;
}

export const products: Product[] = [
  {
    id: 'p1',
    shopId: '1',
    name: 'Fresh Apples',
    price: 120,
    image: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400',
    description: 'Crispy and sweet apples - 1kg',
    category: 'food',
    stock: 50,
  },
  {
    id: 'p2',
    shopId: '1',
    name: 'Bananas',
    price: 40,
    image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=400',
    description: 'Fresh bananas - 1 dozen',
    category: 'food',
    stock: 100,
  },
  {
    id: 'p3',
    shopId: '1',
    name: 'Tomatoes',
    price: 30,
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400',
    description: 'Fresh tomatoes - 1kg',
    category: 'food',
    stock: 75,
  },
  {
    id: 'p4',
    shopId: '2',
    name: 'Cotton T-Shirt',
    price: 499,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
    description: 'Comfortable cotton t-shirt',
    category: 'clothing',
    stock: 30,
  },
  {
    id: 'p5',
    shopId: '2',
    name: 'Denim Jeans',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400',
    description: 'Stylish denim jeans',
    category: 'clothing',
    stock: 20,
  },
  {
    id: 'p6',
    shopId: '3',
    name: 'Paracetamol',
    price: 15,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400',
    description: 'Pain relief tablets - 10 tablets',
    category: 'medical',
    stock: 200,
  },
  {
    id: 'p7',
    shopId: '3',
    name: 'Hand Sanitizer',
    price: 80,
    image: 'https://images.unsplash.com/photo-1585559700398-1385b3a8aeb6?w=400',
    description: '500ml hand sanitizer',
    category: 'medical',
    stock: 150,
  },
  {
    id: 'p8',
    shopId: '4',
    name: 'Money Plant',
    price: 250,
    image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400',
    description: 'Indoor money plant with pot',
    category: 'plants',
    stock: 25,
  },
];
