import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Youtube } from "lucide-react";
import logo from "@/assets/logo.jpg";

const Footer = () => {
  const products = [
    "A-Frame Homes",
    "Prefab Huts",
    "Prefab Villa Homes",
    "Container Homes",
    "RCC Homes",
    "Banquet Halls",
  ];

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Products", href: "#products" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <footer className="bg-wood-dark text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img 
                src={logo} 
                alt="Quality Enterprises Logo" 
                className="h-14 w-auto object-contain rounded-lg"
              />
              <div>
                <h3 className="font-display font-bold text-xl">Quality Enterprises</h3>
                <p className="text-xs opacity-80">Since 10+ Years</p>
              </div>
            </div>
            <p className="text-sm opacity-80 leading-relaxed mb-6">
              Manufacturing high-quality prefabricated homes, RCC homes & handicraft furniture for over 10 years in Uttarakhand, Dehradun.
            </p>
            <div className="flex gap-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6">Our Products</h4>
            <ul className="space-y-3">
              {products.map((product) => (
                <li key={product}>
                  <a href="#products" className="text-sm opacity-80 hover:opacity-100 hover:text-accent transition-all">
                    {product}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-sm opacity-80 hover:opacity-100 hover:text-accent transition-all">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5 text-accent flex-shrink-0" />
                <span className="text-sm opacity-80">Selaqui, Dehradun, Uttarakhand, 248011</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent flex-shrink-0" />
                <a href="tel:+918979322352" className="text-sm opacity-80 hover:opacity-100 hover:text-accent transition-all">
                  +91 8979322352
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent flex-shrink-0" />
                <a href="mailto:qualityenterprises753@gmail.com" className="text-sm opacity-80 hover:opacity-100 hover:text-accent transition-all break-all">
                  qualityenterprises753@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 mt-0.5 text-accent flex-shrink-0" />
                <div className="text-sm opacity-80">
                  <p>Mon - Sun: 9:00 AM - 6:30 PM</p>
                  <p>Friday: By Appointment</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm opacity-60">
              © 2024 Quality Enterprises. All rights reserved.
            </p>
            <p className="text-sm opacity-60">
              Smart. Sustainable. Prefabricated Living.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
