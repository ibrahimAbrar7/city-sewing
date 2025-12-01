import { motion } from 'framer-motion';

const BrandLogos = () => {
  const brands = [
    'Singer',
    'Brother',
    'Janome',
    'Juki',
    'Bernina',
    'Pfaff',
    'Husqvarna',
    'Babylock',
  ];

  return (
    <section className="py-16 bg-secondary">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h3 className="text-2xl font-bold text-foreground mb-2">
            Authorized Dealer for Premium Brands
          </h3>
          <p className="text-muted-foreground">
            Trusted partnerships with the world's leading sewing machine manufacturers
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8 items-center">
          {brands.map((brand, index) => (
            <motion.div
              key={brand}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="flex items-center justify-center"
            >
              <div className="bg-card border border-border rounded-lg p-6 w-full h-24 flex items-center justify-center hover:shadow-lg transition-shadow duration-300 group">
                <span className="text-xl font-bold text-muted-foreground group-hover:text-primary transition-colors">
                  {brand}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-wrap justify-center gap-4"
        >
          <div className="bg-card border border-border rounded-lg px-4 py-2 text-sm font-semibold text-foreground">
            ✓ Factory Authorized
          </div>
          <div className="bg-card border border-border rounded-lg px-4 py-2 text-sm font-semibold text-foreground">
            ✓ Certified Technicians
          </div>
          <div className="bg-card border border-border rounded-lg px-4 py-2 text-sm font-semibold text-foreground">
            ✓ Genuine Parts Only
          </div>
          <div className="bg-card border border-border rounded-lg px-4 py-2 text-sm font-semibold text-foreground">
            ✓ Full Warranty Support
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BrandLogos;
