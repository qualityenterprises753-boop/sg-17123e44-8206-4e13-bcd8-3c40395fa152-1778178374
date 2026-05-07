import { CheckCircle2, Building, Leaf, Shield } from "lucide-react";

const AboutSection = () => {
  const features = [
    {
      icon: Building,
      title: "Premium Quality",
      description: "High-quality materials and craftsmanship in every project",
    },
    {
      icon: Leaf,
      title: "Eco-Friendly",
      description: "Sustainable building practices for a greener future",
    },
    {
      icon: Shield,
      title: "Durability",
      description: "Built to last with weather-resistant materials",
    },
  ];

  const checkpoints = [
    "Suitable in zero maintenance construction",
    "Stylish, contemporary & innovative design",
    "Outstanding insulation for year-round thermal comfort",
    "50+ year economic lifespan",
    "5 year warranty (Structure & Leakage due to rains)",
    "Moveable/transportable structures",
    "Fully recyclable at the end of its lifetime",
  ];

  const hashtags = [
    "#modularhomes",
    "#prefabhomes",
    "#tinsheds",
    "#dreamhomes",
    "#ceiling",
    "#wallpaneling",
    "#banquet halls",
    "#industrial buildings",
    "#prefab-villas",
    "#huts",
    "#construction homes",
    "#handicraft items",
  ];

  return (
    <section id="about" className="pt-0 pb-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-xl">
              <img
                src="/about-experience-interior.png"
                alt="Prefabricated home interior by Quality Enterprises"
                className="w-full h-auto object-contain"
                loading="lazy"
              />
            </div>
            
            {/* Experience badge */}
            <div className="absolute -bottom-8 -right-8 bg-secondary text-secondary-foreground p-6 rounded-2xl shadow-xl">
              <p className="text-4xl font-display font-bold">10+</p>
              <p className="text-sm">Years of Excellence</p>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8">
            <div>
              <p className="text-secondary font-semibold mb-2">About Us</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                <span className="text-primary">Quality and Value</span> ~ For the Long Term
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Welcome to QUALITY ENTERPRISES, where we have been crafting high-quality prefab homes, construction solutions, and handcrafted products for over 10 years.
              </p>
              <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
                We believe everyone deserves the opportunity to own a beautiful and comfortable home, no matter where they live. That’s why we have developed a premium range of prefab homes designed for easy installation on any foundation, making it possible to bring your dream home to life in any location.
              </p>
              <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
                With a focus on quality craftsmanship, modern design, durability, and customer satisfaction, QUALITY ENTERPRISES is committed to creating spaces that combine comfort, style, and functionality.
              </p>
            </div>

            {/* Features grid */}
            <div className="grid sm:grid-cols-3 gap-6">
              {features.map((feature) => (
                <div key={feature.title} className="text-center p-4">
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-3">
                    <feature.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>

            {/* Checkpoints */}
            <div className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-3">
                {checkpoints.map((point) => (
                  <div key={point} className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0" />
                    <span className="text-foreground/80">{point}</span>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border bg-gradient-to-br from-card via-muted to-background p-5">
                <p className="text-foreground/90 leading-relaxed">
                  Our prefab homes are built using high-quality materials and advanced construction techniques. They are rust-proof, fire-proof, weather-proof, and water-proof, and are equipped with premium-quality insulation for maximum comfort and durability. Our homes are designed to last up to 50 years with minimal maintenance.
                </p>
                <p className="mt-4 text-foreground/90 leading-relaxed">
                  Thank you for considering QUALITY ENTERPRISES for your prefab home and cottage needs. We look forward to working with you and helping you create the home of your dreams.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {hashtags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border bg-muted/40 px-3 py-1 text-sm text-foreground/80"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 overflow-hidden rounded-3xl border border-border/60 bg-card shadow-xl">
          <div className="border-b border-border/60 bg-foreground px-6 py-8 text-center md:px-10">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-secondary">
              Trusted Materials
            </p>
            <h3 className="mt-3 font-display text-3xl font-bold text-white md:text-4xl">
              Some of the <span className="text-primary">Brands We Use</span>
            </h3>
            <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-white/80 md:text-lg">
              We use trusted, high-quality brands and materials to ensure strength,
              durability, and a flawless finish in every project we deliver.
            </p>
          </div>

          <div className="aspect-[8/5] bg-card">
            <img
              src="/about-brands-showcase.png"
              alt="Trusted brands and materials used by Quality Enterprises"
              className="h-full w-full object-cover object-bottom"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
