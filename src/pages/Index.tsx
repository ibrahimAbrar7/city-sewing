import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ProductsSection from '@/components/ProductsSection';
import WhyChooseUs from '@/components/WhyChooseUs';
import Testimonials from '@/components/Testimonials';
import BrandLogos from '@/components/BrandLogos';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <ProductsSection />
        <WhyChooseUs />
        <Testimonials />
        <BrandLogos />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
