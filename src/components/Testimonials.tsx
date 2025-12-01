import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Professional Seamstress',
      rating: 5,
      text: "I've been buying from City Sewing for over 10 years. Their expertise and service are unmatched. They helped me choose the perfect industrial machine for my growing business.",
      location: 'Brooklyn, NY',
    },
    {
      name: 'Michael Chen',
      role: 'Fashion Designer',
      rating: 5,
      text: 'The team at City Sewing knows their stuff. They repaired my vintage Singer perfectly and gave me invaluable advice on machine maintenance. Truly professionals!',
      location: 'Manhattan, NY',
    },
    {
      name: 'Emily Rodriguez',
      role: 'Quilting Enthusiast',
      rating: 5,
      text: 'As a beginner, I was overwhelmed with choices. City Sewing took the time to understand my needs and recommended the perfect machine. The after-sales support has been incredible!',
      location: 'Queens, NY',
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
            What Our <span className="text-accent">Customers</span> Say
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Don't just take our word for it—hear from the sewers who trust us
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card rounded-xl p-8 border border-border hover:shadow-xl transition-shadow duration-300 relative"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 text-primary/10">
                <Quote className="w-16 h-16" />
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-muted-foreground mb-6 relative z-10">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="border-t border-border pt-4">
                <div className="font-semibold text-foreground">{testimonial.name}</div>
                <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                <div className="text-xs text-muted-foreground mt-1">{testimonial.location}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 bg-trust/10 text-trust px-6 py-3 rounded-full">
            <Star className="w-5 h-5 fill-current" />
            <span className="font-semibold">4.9/5 Average Rating from 1,200+ Reviews</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
