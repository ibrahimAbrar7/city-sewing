import { motion } from 'framer-motion';
import { Shield, Truck, Headphones, Award, Clock, CreditCard } from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    {
      icon: Shield,
      title: 'Warranty Protection',
      description: 'All machines come with comprehensive warranty coverage for peace of mind',
      color: 'text-primary',
    },
    {
      icon: Truck,
      title: 'Fast Shipping',
      description: 'Free shipping on orders over $500 with expedited delivery options',
      color: 'text-accent',
    },
    {
      icon: Headphones,
      title: 'Expert Support',
      description: '38+ years of experience helping sewers of all skill levels succeed',
      color: 'text-primary',
    },
    {
      icon: Award,
      title: 'Certified Dealers',
      description: 'Authorized dealer for all major brands with genuine products only',
      color: 'text-accent',
    },
    {
      icon: Clock,
      title: 'Lifetime Service',
      description: 'Professional repairs and maintenance for the life of your machine',
      color: 'text-primary',
    },
    {
      icon: CreditCard,
      title: 'Flexible Financing',
      description: 'Multiple payment options and financing plans available',
      color: 'text-accent',
    },
  ];

  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Why Choose <span className="text-primary">City Sewing</span>?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We're not just a store—we're your partner in every stitch
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card rounded-xl p-8 border border-border hover:shadow-lg transition-shadow duration-300 group"
              >
                <div className={`${feature.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-12 h-12" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-primary text-primary-foreground rounded-2xl p-8"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">38+</div>
              <div className="text-sm opacity-90">Years in Business</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">15K+</div>
              <div className="text-sm opacity-90">Happy Customers</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-sm opacity-90">Machines in Stock</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-sm opacity-90">Customer Support</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
