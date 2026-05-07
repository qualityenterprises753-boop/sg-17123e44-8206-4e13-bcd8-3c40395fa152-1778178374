import { Shield, Leaf, Zap, Home, Thermometer, Clock } from "lucide-react";

const TechnologySection = () => {
  const technologies = [
    {
      icon: Shield,
      title: "Steel Frame Construction",
      description: "High-strength MS pipe frames provide superior structural strength and excellent resistance to earthquakes, termites, rust, and fire.",
      image: "/steel-frame-construction.png"
    },
    {
      icon: Thermometer,
      title: "Thermal Insulation",
      description: "Advanced insulation materials maintain comfortable indoor temperatures, reducing energy costs by up to 40%.",
      image: "/thermal-insulation.png"
    },
    {
      icon: Leaf,
      title: "Eco-Friendly Materials",
      description: "Sustainable and recyclable materials minimize environmental impact while ensuring long-lasting durability.",
      image: "/eco-friendly-materials.png"
    },
    {
      icon: Zap,
      title: "Quick Assembly",
      description: "Modular design allows for rapid on-site assembly, reducing construction time by 60% compared to traditional methods.",
      image: "/quick-assembly.png"
    },
    {
      icon: Home,
      title: "Customizable Designs",
      description: "Flexible floor plans and exterior finishes allow complete customization to match your vision and lifestyle.",
      image: "/customizable-designs.png"
    },
    {
      icon: Clock,
      title: "Low Maintenance",
      description: "Weather-resistant materials and quality finishes ensure minimal maintenance requirements for decades.",
      image: "/low-maintenance.png"
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-secondary font-semibold mb-2">Our Technology</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
            Advanced Prefab Technology
          </h2>
          <p className="text-muted-foreground text-lg">
            We use cutting-edge construction technology and premium materials to build homes that are stronger, more efficient, and built to last for generations.
          </p>
        </div>

        {/* Technology Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="bg-card p-8 rounded-2xl border border-border hover:border-primary/50 transition-all duration-300 group"
            >
              {tech.image && (
                <div className="mb-6 overflow-hidden rounded-xl border border-border/60">
                  <img
                    src={tech.image}
                    alt={tech.title}
                    className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                </div>
              )}
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <tech.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-3">
                {tech.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {tech.description}
              </p>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <div className="mt-24">
          <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground text-center mb-12">
            Our Construction Process
          </h3>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Design", desc: "Custom floor plans tailored to your needs" },
              { step: "02", title: "Manufacture", desc: "Precision factory production of all components" },
              { step: "03", title: "Transport", desc: "Safe delivery to your construction site" },
              { step: "04", title: "Assembly", desc: "Quick on-site installation by experts" }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground font-bold text-xl flex items-center justify-center mx-auto mb-4">
                  {item.step}
                </div>
                <h4 className="font-display font-bold text-foreground mb-2">{item.title}</h4>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnologySection;
