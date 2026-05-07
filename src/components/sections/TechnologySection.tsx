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
    desc: "Our prefab structure design process begins with understanding your vision, space requirements, and budget. We first create detailed 2D plans and structural layouts to ensure perfect space utilization and strong engineering. Our expert team then develops a modern prefab design focused on durability, functionality, and aesthetics. Using high-quality materials and advanced fabrication techniques, every structure is carefully planned for faster installation, cost efficiency, and long-lasting performance. From concept and design to manufacturing and final installation, we deliver smart, sustainable, and customized prefab solutions for homes, offices, resorts, farmhouses, and commercial spaces.",
    icon: DraftingCompass,
    image: "/prefab-structure-design-process.png",
  },
  {
    step: "02",
    title: "Framing Process",
    desc: "We use high-quality Apollo pipes and strong steel sections for the framing of these prefab homes. Different pipe sizes are used according to the structural requirements, including 2\"×2\" square pipes, 4\"×2\" pipes, 3\"×1.5\" pipes, 4\"×4\" pipes, and other durable steel sections. After the main frame is fabricated, precise openings are created for electrical wiring and plumbing fittings to ensure a clean and efficient installation process. The entire structure is then treated with primer and premium protective paint to enhance durability, strength, and resistance against rust and weather conditions. Once all these processes are completed, the framing structure is fully prepared for the next stage of construction.",
    icon: Frame,
    image: "/prefab-structure-framing-process.png",
  },
  {
    step: "03",
    title: "Wall Process",
    desc: "After the steel frame is completed, a high-quality cement fiber board is fixed to one side of the wall structure. The wall cavity is then filled with premium Rockwool insulation, which helps maintain a comfortable indoor temperature by keeping the house cool in summer and warm in winter, while also providing excellent sound insulation. Once the insulation process is completed, cement fiber boards are installed on the other side of the frame to create a strong, durable, and long-lasting wall system. For the exterior finish, we use stylish cement fiber cladding that gives the homes a modern and luxurious appearance while adding extra weather protection. For interior walls, we offer elegant Pinewood or PVC panel finishes that enhance the beauty of the interiors and provide a clean, premium look. After all finishing work is completed, the wall structure is fully prepared and ready for the next stage of construction.",
    icon: PanelsTopLeft,
    image: "/prefab-wall-process.png",
  },
  {
    step: "04",
    title: "Roofing Process",
    desc: "We design and build three types of roofing systems to match different architectural styles, weather conditions, and customer preferences. Our roofs are engineered for superior strength, long-lasting durability, weather resistance, and an elegant finish.",
    roofSections: [
      {
        label: "Flat Roof System",
        text: "In flat roof construction, we first install high-quality galvanized decking sheets over the roof structure. Steel reinforcement bars are then placed carefully to increase the structural strength and load-bearing capacity of the roof. After this, a strong 4-inch RCC concrete layer is cast to provide maximum durability, stability, and long-lasting performance. Once all these processes are completed, the flat roof system is fully prepared and ready for use.",
      },
      {
        label: "Sloped Shingle Roof System",
        text: "For sloped roofs, cement fiber boards are first fixed to the roof frame, followed by the application of a waterproof membrane for complete weather protection. After this, premium roofing shingles are installed across the roof surface, giving the home a modern, stylish, and luxurious appearance while also improving durability and insulation. The sloped shingle roof is then fully completed and ready.",
      },
      {
        label: "Metal & Stone-Coated Roof System",
        text: "This roofing style is also designed with a sloped structure, where we use high-quality color-coated metal roofing sheets and premium stone-coated roof tiles. These roofing materials are lightweight, weather-resistant, low-maintenance, and highly durable. They not only provide excellent long-term performance but also give the building a modern, elegant, and premium architectural look.",
      },
    ],
    icon: House,
    image: "/prefab-roofing-process.png",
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
              <div className="mb-6 overflow-hidden rounded-xl border border-border/60">
                <img
                  src={tech.image}
                  alt={tech.title}
                  className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  loading="lazy"
                />
              </div>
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

        <div className="mt-24 overflow-hidden rounded-[32px] bg-[#050505] px-6 py-14 shadow-[0_24px_80px_rgba(0,0,0,0.38)] md:px-10 lg:px-14">
          <div className="mx-auto max-w-4xl text-center">
            <h3 className="font-display text-3xl font-bold text-white md:text-5xl">
              Our <span className="text-orange-500">4-Step</span> Construction
              Process
            </h3>
            <div className="mx-auto mt-6 flex max-w-xs items-center justify-center gap-4 text-orange-500">
              <div className="h-px flex-1 bg-orange-500/60" />
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-orange-500/50 bg-orange-500/10">
                <House className="h-5 w-5" />
              </div>
              <div className="h-px flex-1 bg-orange-500/60" />
            </div>
            <p className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed text-white/80 md:text-[1.35rem]">
              A streamlined prefab construction journey that ensures superior
              quality, faster delivery, and precision at every stage.
            </p>
          </div>

          <div className="mt-14">
            {processSteps.map((item, index) => (
              <div
                key={item.step}
                className={`grid gap-6 py-8 md:grid-cols-[150px_1fr] md:gap-10 ${
                  index !== processSteps.length - 1
                    ? "border-b border-white/10"
                    : ""
                }`}
              >
                <div className="flex justify-center md:justify-start">
                  <div className="flex flex-col items-center">
                    <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-orange-300/30 bg-orange-500 text-4xl font-bold text-black shadow-[0_0_35px_rgba(249,115,22,0.45)]">
                      {item.step}
                    </div>
                    {index !== processSteps.length - 1 && (
                      <div className="mt-3 hidden h-16 w-px bg-gradient-to-b from-orange-300 via-orange-400 to-orange-600 md:block" />
                    )}
                  </div>
                </div>

                <div className="grid gap-5 md:grid-cols-[110px_1fr] md:items-start">
                  <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-[28px] border border-orange-500/20 bg-orange-500/5 text-orange-500 md:mx-0">
                    <item.icon className="h-14 w-14 stroke-[1.6]" />
                  </div>
                  <div className="text-center md:text-left">
                    <h4 className="font-display text-3xl font-bold text-white">
                      {item.title}
                    </h4>
                    {item.image && (
                      <div className="mt-6 overflow-hidden rounded-2xl border border-orange-500/20 bg-white/[0.03] p-2">
                        <img
                          src={item.image}
                          alt={`${item.title} process`}
                          className="w-full rounded-xl object-contain"
                          loading="lazy"
                        />
                      </div>
                    )}
                    {item.title === "Roofing Process" && item.roofSections ? (
                      <div className="mx-auto mt-4 max-w-2xl space-y-4 text-sm leading-6 text-white/80 md:mx-0 md:text-[15px]">
                        <p>{item.desc}</p>
                        {item.roofSections.map((section) => (
                          <p key={section.label}>
                            <span className="font-bold text-orange-500">
                              {section.label}:
                            </span>{" "}
                            {section.text}
                          </p>
                        ))}
                      </div>
                    ) : (
                      <p className="mx-auto mt-4 max-w-2xl whitespace-pre-line text-sm leading-6 text-white/80 md:mx-0 md:text-[15px]">
                        {item.desc}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnologySection;