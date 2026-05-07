import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppPopup from "@/components/WhatsAppPopup";
import HeroSection from "@/components/sections/HeroSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import AboutSection from "@/components/sections/AboutSection";
import TechnologySection from "@/components/sections/TechnologySection";
import ProductsSection from "@/components/sections/ProductsSection";
import GallerySection from "@/components/sections/GallerySection";
import ContactSection from "@/components/sections/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <section id="home">
          <HeroSection />
        </section>
        
        <FeaturesSection />
        
        <section id="about">
          <AboutSection />
        </section>
        
        <div className="py-8 md:py-12" />
        
        <section id="technology">
          <TechnologySection />
        </section>
        
        <div className="py-8 md:py-12" />
        
        <section id="products">
          <ProductsSection />
        </section>
        
        <div className="py-8 md:py-12" />
        
        <section id="gallery">
          <GallerySection />
        </section>
        
        <div className="py-8 md:py-12" />
        
        <section id="contact">
          <ContactSection />
        </section>
      </main>
      <Footer />
      <WhatsAppPopup />
    </div>
  );
};

export default Index;
