import { Home, Zap, Shield, Leaf, Wallet, Settings } from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Quick Installation",
      description: "Ready to move in within 45-60 days. Fast construction means you get your dream home sooner."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Premium Quality",
      description: "Built with high-grade materials and expert craftsmanship. Durable structures that last generations."
    },
    {
      icon: <Wallet className="w-8 h-8" />,
      title: "Cost Effective",
      description: "30-40% more affordable than traditional construction without compromising on quality or design."
    },
    {
      icon: <Settings className="w-8 h-8" />,
      title: "Fully Customizable",
      description: "Tailor every aspect to your needs - from layout and size to finishes and features."
    },
    {
      icon: <Leaf className="w-8 h-8" />,
      title: "Eco-Friendly",
      description: "Sustainable building practices with minimal waste. Energy-efficient designs reduce your carbon footprint."
    },
    {
      icon: <Home className="w-8 h-8" />,
      title: "Modern Design",
      description: "Contemporary aesthetics with smart space utilization. Beautiful homes that stand out."
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Why Choose <span className="text-primary">Quality Enterprises?</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience the perfect blend of innovation, quality, and affordability in modern prefab construction
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group bg-card rounded-2xl p-6 md:p-8 border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              {/* Icon */}
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-5 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                {feature.icon}
              </div>

              {/* Content */}
              <h3 className="font-display text-xl md:text-2xl font-semibold mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12 md:mt-16">
          <a 
            href="#contact"
            className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-semibold hover:bg-primary/90 transition-colors shadow-lg hover:shadow-xl"
          >
            Get Your Free Quote
            <Zap className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;