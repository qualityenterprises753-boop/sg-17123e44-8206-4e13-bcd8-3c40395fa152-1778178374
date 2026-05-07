import { Phone, MessageCircle, Mail, Instagram, Sparkles } from "lucide-react";

const HeroSection = () => {
  return (
    <section id="home" className="pt-28 md:pt-32">
      {/* Hero Image - Full Width */}
      <div className="relative w-full">
        <img 
          src="/hero-home.png"
          alt="Quality Enterprises Prefab Home"
          className="w-full h-auto"
        />
      </div>

      {/* Content Below Image */}
      <div className="bg-background py-6 md:py-10">
        <div className="container mx-auto px-4">
          <div className="hero-panel-3d rounded-3xl border border-border px-4 py-6 md:px-8 md:py-10">
          {/* Decorative Element */}
          <div className="flex justify-center mb-4">
            <div className="flex items-center gap-2">
              <div className="h-[1px] w-8 md:w-12 bg-gradient-to-r from-transparent to-primary"></div>
              <Sparkles className="w-4 h-4 text-primary animate-pulse" />
              <div className="h-[1px] w-8 md:w-12 bg-gradient-to-l from-transparent to-primary"></div>
            </div>
          </div>

          {/* Main Headline */}
          <div className="text-center mb-6 space-y-2">
            <h1 className="font-display text-2xl md:text-4xl lg:text-5xl font-bold leading-tight tracking-tight">
              <span className="bg-gradient-to-r from-primary via-orange-400 to-primary bg-clip-text text-transparent drop-shadow-lg">
                LUXURY MODULAR
              </span>
            </h1>
            <h2 className="font-display text-xl md:text-3xl lg:text-4xl font-semibold leading-tight tracking-wide">
              <span className="bg-gradient-to-r from-primary via-orange-400 to-primary bg-clip-text text-transparent drop-shadow-lg">
                PREFAB HOMES
              </span>
            </h2>
            <h2 className="font-display text-xl md:text-3xl lg:text-4xl font-bold leading-tight tracking-wide">
              <span className="bg-gradient-to-r from-primary via-orange-400 to-primary bg-clip-text text-transparent drop-shadow-lg">
                METAL
              </span>{" "}
              <span className="text-foreground/80 font-light">HANDICRAFT</span>
            </h2>
            <h2 className="font-display text-xl md:text-3xl lg:text-4xl font-bold leading-tight tracking-wide">
              <span className="bg-gradient-to-r from-primary via-orange-400 to-primary bg-clip-text text-transparent drop-shadow-lg">
                & BUILDING
              </span>{" "}
              <span className="text-foreground/80 font-light">CONSTRUCTION COMPANY</span>
            </h2>
          </div>

          {/* Decorative Divider */}
          <div className="flex justify-center mb-6">
            <div className="h-1 w-16 md:w-24 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full"></div>
          </div>


          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-3 md:gap-6 max-w-2xl mx-auto">
            <div className="text-center">
              <p className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-primary">200+</p>
              <p className="text-xs md:text-sm text-muted-foreground mt-1">Homes Built</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-primary">1000+</p>
              <p className="text-xs md:text-sm text-muted-foreground mt-1">Happy Clients</p>
            </div>
            <div className="text-center relative group">
              <div className="relative z-10">
                <p className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-primary">10+</p>
                <p className="text-xs md:text-sm text-muted-foreground mt-1">Years of Excellence</p>
              </div>
              <div className="absolute inset-0 rounded-lg overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <img 
                  src="/experience-showcase.png" 
                  alt="Quality Craftsmanship - 10+ Years of Excellence"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"></div>
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>

      {/* Fixed Bottom Contact Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-card border-t border-border">
        <div className="flex justify-around items-center py-3">
          <a 
            href="https://wa.me/918979322352" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1 text-green-500 hover:scale-110 transition-transform"
          >
            <MessageCircle className="w-6 h-6" />
            <span className="text-xs text-muted-foreground hidden sm:block">WhatsApp</span>
          </a>
          <a 
            href="tel:+918979322352"
            className="flex flex-col items-center gap-1 text-primary hover:scale-110 transition-transform"
          >
            <Phone className="w-6 h-6" />
            <span className="text-xs text-muted-foreground hidden sm:block">Call</span>
          </a>
          <a 
            href="mailto:qualityenterprises753@gmail.com"
            className="flex flex-col items-center gap-1 text-pink-500 hover:scale-110 transition-transform"
          >
            <Mail className="w-6 h-6" />
            <span className="text-xs text-muted-foreground hidden sm:block">Email</span>
          </a>
          <a 
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1 text-foreground hover:scale-110 transition-transform"
          >
            <Instagram className="w-6 h-6" />
            <span className="text-xs text-muted-foreground hidden sm:block">Instagram</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
