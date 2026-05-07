import {
  Shield,
  Leaf,
  Zap,
  Home,
  Thermometer,
  Clock,
  DraftingCompass,
  Frame,
  PanelsTopLeft,
  House,
} from "lucide-react";

const technologies = [
  {
    icon: Shield,
    title: "Steel Frame Construction",
    description:
      "High-strength MS pipe frames provide superior structural strength and excellent resistance to earthquakes, termites, rust, and fire.",
    image: "/steel-frame-construction.png",
  },
  {
    icon: Thermometer,
    title: "Thermal Insulation",
    description:
      "Advanced insulation materials maintain comfortable indoor temperatures, reducing energy costs by up to 40%.",
    image: "/thermal-insulation.png",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly Materials",
    description:
      "Sustainable and recyclable materials minimize environmental impact while ensuring long-lasting durability.",
    image: "/eco-friendly-materials.png",
  },
  {
    icon: Zap,
    title: "Quick Assembly",
    description:
      "Modular design allows for rapid on-site assembly, reducing construction time by 60% compared to traditional methods.",
    image: "/quick-assembly.png",
  },
  {
    icon: Home,
    title: "Customizable Designs",
    description:
      "Flexible floor plans and exterior finishes allow complete customization to match your vision and lifestyle.",
    image: "/customizable-designs.png",
  },
  {
    icon: Clock,
    title: "Low Maintenance",
    description:
      "Weather-resistant materials and quality finishes ensure minimal maintenance requirements for decades.",
    image: "/low-maintenance.png",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Design",
    desc: "Custom floor plans tailored to your needs",
    icon: DraftingCompass,
    iconClassName: "text-primary",
    iconWrapClassName: "bg-primary/10",
  },
  {
    step: "02",
    title: "Framing Process",
    desc: "Structural framing is prepared with precision for lasting strength",
    icon: Frame,
    iconClassName: "text-primary",
    iconWrapClassName: "bg-primary/10",
  },
  {
    step: "03",
    title: "Wall Process",
    desc: "Wall sections are aligned and readied for efficient installation",
    icon: PanelsTopLeft,
    iconClassName: "text-primary",
    iconWrapClassName: "bg-primary/10",
  },
  {
    step: "04",
    title: "Roofing Process",
    desc: "Roof structure is completed to secure the home from the elements",
    icon: House,
    iconClassName: "text-orange-500",
    iconWrapClassName: "bg-orange-500/10",
  },
];

const TechnologySection = () => {
  return (
    <section className="bg-muted/30 py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-2 font-semibold text-secondary">Our Technology</p>
          <h2 className="mb-6 font-display text-3xl font-bold text-foreground md:text-4xl">
            Advanced Prefab Technology
          </h2>
          <p className="text-lg text-muted-foreground">
            We use cutting-edge construction technology and premium materials to
            build homes that are stronger, more efficient, and built to last
            for generations.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {technologies.map((tech) => (
            <div
              key={tech.title}
              className="group rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:border-primary/50"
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
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                <tech.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mb-3 font-display text-xl font-bold text-foreground">
                {tech.title}
              </h3>
              <p className="leading-relaxed text-muted-foreground">
                {tech.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-24">
          <h3 className="mb-12 text-center font-display text-2xl font-bold text-foreground md:text-3xl">
            Our 4-Step Construction Process
          </h3>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {processSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-border/70 bg-card px-6 py-8 text-center shadow-sm"
              >
                <div className="mb-5 flex items-center justify-center gap-3">
                  <div className="text-sm font-semibold tracking-[0.24em] text-muted-foreground">
                    {item.step}
                  </div>
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-full ${item.iconWrapClassName}`}
                  >
                    <item.icon className={`h-6 w-6 ${item.iconClassName}`} />
                  </div>
                </div>
                <h4 className="mb-2 font-display font-bold text-foreground">
                  {item.title}
                </h4>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnologySection;