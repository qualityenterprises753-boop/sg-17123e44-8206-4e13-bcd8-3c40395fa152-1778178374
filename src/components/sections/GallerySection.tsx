import prefabHome1 from "@/assets/prefab-home-1.png";
import prefabHome2 from "@/assets/prefab-home-2.png";

const GallerySection = () => {
  const galleryImages = [
    {
      src: prefabHome1,
      alt: "Prefab Home Project",
      span: "col-span-2 row-span-2",
    },
    {
      src: prefabHome2,
      alt: "Modern Prefab Home",
      span: "col-span-1",
    },
    {
      src: "https://lh3.googleusercontent.com/sitesv/AAzXCkfzYiGeiqyZH64oXB7f41irOoSNCfwkYI-24wV1musD43RY3714OQTGAVJ9vHqYD_X2EQjmtiKIQ4hcXotPOVX56oyQldTddwv4i_sTAciHnIT5v3h5SADzDLoe_Bz01r3b7dyJCJ42WcIdGNrsNXLs1DOAx0j3C4KxDd79p21G_FYVR1P99WoLA_M=w1280",
      alt: "Categories of Prefab Homes",
      span: "col-span-1",
    },
    {
      src: "https://lh3.googleusercontent.com/sitesv/AAzXCkd3qIRtExkPJR2OlCx_F72s1mOZyYZLOin0OjXJ6S3Ijj0feueEGaiA-kAKhsJfGw2k1sT_JgcGALk8fPnGDI-pNqZjq9hXLWW1mGsKZHqueAz2xZIQK6vuQo6KhVoTAId_rKVY0PLTXJGAqYTggBix_jV1eHaYY4TIam9-NEKj5u0nGjXIcrNWGh4fs6pJboKj1Wd8Pjz-BeMa3umSNI2VePj7mihpkvYvLs0=w1280",
      alt: "Book Your Dream Prefab Home",
      span: "col-span-2",
    },
    {
      src: "https://lh3.googleusercontent.com/sitesv/AAzXCkdVrtY_GqsiGVIbhYlTBSZC5i4IK_0LRTBnv9fm6VZ-snjpHV3MkNHv3AIbnboBff-OznIlcIlW-qH_CpiIycKzdnlXZg9Cw7O_4PhX-oKB3AK3FhaKXSlXPoNAanPaoqtp22dawJXyBi5Jp3msTUyT4sKR7Xvj3JXwiHLBMbtsNgvQ6BMdHszE2bx9qL5b-Wmra9y44k-QV8PA_41qe9CHu4ulF926EyrZ=w1280",
      alt: "Brands We Use",
      span: "col-span-2",
    },
  ];

  return (
    <section id="gallery" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-secondary font-semibold mb-2">Our Gallery</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Some of Our Projects
          </h2>
          <p className="text-muted-foreground text-lg">
            Explore our portfolio of completed prefab homes and projects across Uttarakhand and India.
          </p>
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className={`${image.span} relative group overflow-hidden rounded-2xl cursor-pointer`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-wood-dark/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-primary-foreground transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="font-medium">{image.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
