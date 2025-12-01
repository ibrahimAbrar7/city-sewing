import { motion } from 'framer-motion';
import ProductCard from './ProductCard';
import domesticMachine from '@/assets/domestic-machine.jpg';
import industrialMachine from '@/assets/industrial-machine.jpg';
import preownedMachine from '@/assets/preowned-machine.jpg';
import accessories from '@/assets/accessories.jpg';

const ProductsSection = () => {
  const bestSellers = [
    {
      id: 'bs-1',
      name: 'Singer Quantum Stylist 9985',
      price: 599,
      image: domesticMachine,
      category: 'Domestic Machines',
      rating: 4.9,
      reviews: 342,
      badge: 'BEST SELLER',
    },
    {
      id: 'bs-2',
      name: 'Juki DDL-8700 Industrial',
      price: 1299,
      image: industrialMachine,
      category: 'Industrial Machines',
      rating: 4.8,
      reviews: 156,
      badge: 'PRO CHOICE',
    },
    {
      id: 'bs-3',
      name: 'Premium Accessories Bundle',
      price: 149,
      image: accessories,
      category: 'Accessories',
      rating: 4.7,
      reviews: 521,
      badge: 'BUNDLE',
    },
    {
      id: 'bs-4',
      name: 'Certified Pre-Owned Brother',
      price: 399,
      image: preownedMachine,
      category: 'Pre-Owned',
      rating: 4.6,
      reviews: 89,
      badge: 'CERTIFIED',
    },
  ];

  const newArrivals = [
    {
      id: 'na-1',
      name: 'Brother CS7000i Computerized',
      price: 449,
      image: domesticMachine,
      category: 'Domestic Machines',
      rating: 4.9,
      reviews: 78,
      badge: 'NEW',
    },
    {
      id: 'na-2',
      name: 'Janome HD3000 Heavy Duty',
      price: 749,
      image: industrialMachine,
      category: 'Industrial Machines',
      rating: 4.8,
      reviews: 45,
      badge: 'NEW',
    },
    {
      id: 'na-3',
      name: 'Essential Presser Feet Set',
      price: 89,
      image: accessories,
      category: 'Accessories',
      rating: 4.7,
      reviews: 156,
      badge: 'NEW',
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Best Sellers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Best-Selling <span className="text-primary">Machines</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Our most popular sewing machines trusted by thousands of satisfied customers
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((product, index) => (
              <ProductCard key={product.id} {...product} index={index} />
            ))}
          </div>
        </motion.div>

        {/* New Arrivals */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              New <span className="text-accent">Arrivals</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Latest additions to our premium collection
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {newArrivals.map((product, index) => (
              <ProductCard key={product.id} {...product} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductsSection;
