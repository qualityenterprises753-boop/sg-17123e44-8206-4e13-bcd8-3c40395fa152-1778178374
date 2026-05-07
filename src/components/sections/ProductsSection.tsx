import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const ProductsSection = () => {
  const products = [
    {
      name: "A-Frame Homes",
      description: "Modern triangular design perfect for mountain retreats and resorts",
      image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=600&h=400&fit=crop",
      price: "₹8 Lakh onwards",
    },
    {
      name: "Prefab Huts",
      description: "Cozy and charming huts ideal for eco-tourism and farmhouses",
      image: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=600&h=400&fit=crop",
      price: "₹3 Lakh onwards",
    },
    {
      name: "Prefab Villa Homes",
      description: "Luxurious villas with modern amenities and elegant design",
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=400&fit=crop",
      price: "₹15 Lakh onwards",
    },
    {
      name: "Container Homes",
      description: "Innovative shipping container conversions for modern living",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop",
      price: "₹5 Lakh onwards",
    },
    {
      name: "RCC Homes",
      description: "Durable reinforced concrete prefab structures",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop",
      price: "₹12 Lakh onwards",
    },
    {
      name: "Banquet Halls",
      description: "Spacious prefab halls for events and celebrations",
      image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600&h=400&fit=crop",
      price: "₹25 Lakh onwards",
    },
  ];

  const otherProducts = [
    "Industrial Buildings",
    "Tin Sheds",
    "Roof Ceiling",
    "Wall Panels",
    "Metal Handicraft Furniture",
    "RCC Roof Prefab Homes",
  ];

  return (
    <section id="products" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-secondary font-semibold mb-2">Our Products</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Explore Our Range of Prefab Solutions
          </h2>
          <p className="text-muted-foreground text-lg">
            From cozy huts to luxurious villas, we offer a complete range of prefabricated structures to meet every need.
          </p>
        </div>

        {/* Products grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {products.map((product) => (
            <div
              key={product.name}
              className="group bg-card rounded-2xl overflow-hidden shadow-lg border border-border hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                  {product.price}
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  {product.name}
                </h3>
                <p className="text-muted-foreground mb-4">{product.description}</p>
                <Button variant="outline" className="w-full group/btn border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Other products */}
        <div className="bg-muted/50 rounded-2xl p-8 text-center">
          <h3 className="font-display text-xl font-semibold text-foreground mb-4">
            We Also Offer
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {otherProducts.map((product) => (
              <span
                key={product}
                className="bg-card px-4 py-2 rounded-full text-foreground/80 border border-border hover:border-primary hover:text-primary transition-colors cursor-pointer"
              >
                {product}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
