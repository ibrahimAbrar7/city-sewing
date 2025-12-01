import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Youtube } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="text-2xl font-bold mb-4">
              CITY <span className="text-accent">SEWING</span>
            </div>
            <p className="text-background/70 mb-6">
              New York's premier destination for sewing machines, repairs, and expert advice since 1985.
            </p>
            <div className="flex gap-3">
              <Button size="icon" variant="ghost" className="hover:bg-primary hover:text-primary-foreground">
                <Facebook className="w-5 h-5" />
              </Button>
              <Button size="icon" variant="ghost" className="hover:bg-primary hover:text-primary-foreground">
                <Instagram className="w-5 h-5" />
              </Button>
              <Button size="icon" variant="ghost" className="hover:bg-primary hover:text-primary-foreground">
                <Youtube className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-background/70">
              <li><a href="#domestic" className="hover:text-accent transition">Domestic Machines</a></li>
              <li><a href="#industrial" className="hover:text-accent transition">Industrial Machines</a></li>
              <li><a href="#preowned" className="hover:text-accent transition">Pre-Owned</a></li>
              <li><a href="#accessories" className="hover:text-accent transition">Accessories</a></li>
              <li><a href="#services" className="hover:text-accent transition">Repair Services</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-bold text-lg mb-4">Customer Service</h4>
            <ul className="space-y-2 text-background/70">
              <li><a href="#shipping" className="hover:text-accent transition">Shipping Information</a></li>
              <li><a href="#returns" className="hover:text-accent transition">Returns & Exchanges</a></li>
              <li><a href="#warranty" className="hover:text-accent transition">Warranty Policy</a></li>
              <li><a href="#financing" className="hover:text-accent transition">Financing Options</a></li>
              <li><a href="#faq" className="hover:text-accent transition">FAQ</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-lg mb-4">Contact Us</h4>
            <div className="space-y-4 text-background/70">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-1 flex-shrink-0 text-accent" />
                <div>
                  <div className="font-semibold text-background">Visit Our Store</div>
                  <div>300 West 38th Street</div>
                  <div>New York, NY 10018</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent" />
                <a href="tel:+12125551234" className="hover:text-accent transition">
                  (212) 555-1234
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent" />
                <a href="mailto:info@citysewing.com" className="hover:text-accent transition">
                  info@citysewing.com
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 mt-1 flex-shrink-0 text-accent" />
                <div>
                  <div className="font-semibold text-background">Store Hours</div>
                  <div>Mon-Fri: 9:00 AM - 6:00 PM</div>
                  <div>Saturday: 10:00 AM - 5:00 PM</div>
                  <div>Sunday: Closed</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Map Embed */}
        <div className="mt-12 rounded-xl overflow-hidden border-4 border-background/10">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.6735788703964!2d-73.99168368459391!3d40.75437197932736!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259ae15b2adcb%3A0x7955420634fd7eba!2s300%20W%2038th%20St%2C%20New%20York%2C%20NY%2010018!5e0!3m2!1sen!2sus!4v1234567890123"
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-background/70">
            <div>
              © 2024 City Sewing. All rights reserved.
            </div>
            <div className="flex gap-6">
              <a href="#privacy" className="hover:text-accent transition">Privacy Policy</a>
              <a href="#terms" className="hover:text-accent transition">Terms of Service</a>
              <a href="#accessibility" className="hover:text-accent transition">Accessibility</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
