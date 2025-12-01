import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Award, Truck, Headphones } from 'lucide-react';
import heroImage from '@/assets/hero-sewing-machine.jpg';

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-background via-secondary to-background py-20 lg:py-32 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, hsl(var(--primary)) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-semibold mb-6"
            >
              Since 1985 • New York's Trusted Sewing Experts
            </motion.div>

            <h1 className="text-5xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
              Premium Sewing
              <br />
              <span className="text-primary">Machines</span> &
              <br />
              <span className="text-accent">Service</span>
            </h1>

            <p className="text-lg text-muted-foreground mb-8 max-w-xl">
              From beginner sewers to industrial professionals, we provide the finest sewing machines, 
              expert repairs, and lifetime support. Your craft deserves the best.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Shop Machines
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline">
                Book Repair Service
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-border">
              <div className="flex flex-col items-start gap-2">
                <Award className="w-8 h-8 text-accent" />
                <div className="text-xs font-semibold text-foreground">Certified Dealers</div>
              </div>
              <div className="flex flex-col items-start gap-2">
                <Truck className="w-8 h-8 text-accent" />
                <div className="text-xs font-semibold text-foreground">Fast Shipping</div>
              </div>
              <div className="flex flex-col items-start gap-2">
                <Headphones className="w-8 h-8 text-accent" />
                <div className="text-xs font-semibold text-foreground">Expert Support</div>
              </div>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={heroImage}
                alt="Premium Sewing Machine"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>

            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="absolute -bottom-6 -left-6 bg-accent text-accent-foreground px-6 py-4 rounded-xl shadow-xl"
            >
              <div className="text-3xl font-bold">38+</div>
              <div className="text-sm">Years Excellence</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
