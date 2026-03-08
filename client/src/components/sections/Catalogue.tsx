import { motion } from "framer-motion";
import { useProducts } from "@/hooks/use-products";

const IMAGE_OVERRIDES = {
  mensKurta:
    "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcT7wR28G1y-OORQoN-FjHGy_LDtboV6ntAMsEg3HzY7dCuQ9-UKWtG04UyZyWPRb7OQ4lMOSqkfc5JE06fOsvVEpiw4x5lLulaMCrH8VAQ3TNnCS2QdyB9yXg",
  bridalLehenga:
    "https://www.cdnensemble.xyz/pub/media/catalog/product/cache/391a5e1abf666a8c41861a6cd6227bf9/1/4/14225ttb19-1.jpg",
  kidsLehengaCholi: "https://m.media-amazon.com/images/I/710K-TwfgBL._SY741_.jpg",
  designerSherwani:
    "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTJAuIXAxybaqXULskYpF9LifmBHSKl6QtY7Y-vdzEDiK9MpYpjSTnfPYaUnR1M6cPflsWqcsowNTIiNChYzqjk-I-MDBEAMWS1y1CMpWtebRrB4oc9UGvLpQ",
  casualKurti: "https://m.media-amazon.com/images/I/71X5DF+c+gL._SX522_.jpg",
};

// Fallback data if DB is completely empty (for nice presentation)
const FALLBACK_PRODUCTS = [
  {
    id: 1,
    name: "Classic Silk Saree",
    price: "Rs 3,500",
    imageUrl:
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Men's Cotton Kurta",
    price: "Rs 1,200",
    imageUrl: IMAGE_OVERRIDES.mensKurta,
  },
  {
    id: 3,
    name: "Kids Lehenga Choli",
    price: "Rs 1,800",
    imageUrl: IMAGE_OVERRIDES.kidsLehengaCholi,
  },
  {
    id: 4,
    name: "Bridal Lehenga",
    price: "Rs 12,000",
    imageUrl: IMAGE_OVERRIDES.bridalLehenga,
  },
  {
    id: 5,
    name: "Designer Sherwani",
    price: "Rs 8,500",
    imageUrl: IMAGE_OVERRIDES.designerSherwani,
  },
  {
    id: 6,
    name: "Casual Kurti",
    price: "Rs 800",
    imageUrl: IMAGE_OVERRIDES.casualKurti,
  },
];

function resolveProductImage(name: string, currentUrl: string) {
  if (/kurta/i.test(name) && (/men/i.test(name) || /man's/i.test(name))) {
    return IMAGE_OVERRIDES.mensKurta;
  }
  if (/bridal/i.test(name) && /lehenga/i.test(name)) {
    return IMAGE_OVERRIDES.bridalLehenga;
  }
  if (/kids/i.test(name) && /lehenga/i.test(name)) {
    return IMAGE_OVERRIDES.kidsLehengaCholi;
  }
  if (/sherwani/i.test(name)) {
    return IMAGE_OVERRIDES.designerSherwani;
  }
  if (/kurti/i.test(name)) {
    return IMAGE_OVERRIDES.casualKurti;
  }
  return currentUrl;
}

export function Catalogue() {
  const { data: products, isLoading } = useProducts();

  const displayProducts =
    products && products.length > 0 ? products : FALLBACK_PRODUCTS;

  const getWhatsAppUrl = () => {
    const phoneNumber = "919876543210";
    const message = "Hello Indian Cloth House, I want to place an order.";
    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <section id="catalogue" className="py-20 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Our <span className="text-primary italic">Collection</span>
            </h2>
            <p className="text-lg text-foreground/70">
              Browse through our handpicked selection of premium clothing. See
              something you like? Order directly via WhatsApp.
            </p>
          </motion.div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="animate-pulse flex flex-col gap-4">
                <div className="bg-muted rounded-2xl aspect-[3/4] w-full" />
                <div className="h-6 bg-muted rounded-md w-3/4" />
                <div className="h-5 bg-muted rounded-md w-1/3" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {displayProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group flex flex-col bg-card rounded-2xl overflow-hidden shadow-sm border border-border/50 hover:shadow-xl hover:border-primary/20 transition-all duration-300"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                  <img
                    src={resolveProductImage(product.name, product.imageUrl)}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="font-display text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-lg font-medium text-foreground/80 flex-grow">
                    {product.price}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed right-4 bottom-4 sm:right-6 sm:bottom-6 z-50 inline-flex items-center gap-2 py-3 px-4 bg-[#25D366] text-white font-semibold rounded-full shadow-xl hover:bg-[#1FAF58] transition-colors"
        >
          <img
            src="/whatsapp-logo.png"
            alt="WhatsApp"
            className="w-5 h-5 object-contain"
          />
          Order on WhatsApp
        </a>
      </div>
    </section>
  );
}
