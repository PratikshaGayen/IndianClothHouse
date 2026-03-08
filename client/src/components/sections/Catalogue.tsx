import { motion } from "framer-motion";
import { MessageCircle, ExternalLink } from "lucide-react";
import { useProducts } from "@/hooks/use-products";

// Fallback data if DB is completely empty (for nice presentation)
const FALLBACK_PRODUCTS = [
  {
    id: 1,
    name: "Elegant Silk Saree",
    price: "₹4,500",
    imageUrl: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Men's Classic Kurta Set",
    price: "₹2,200",
    imageUrl: "https://images.unsplash.com/photo-1596455607563-ad6193f76b97?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Designer Bridal Lehenga",
    price: "₹15,000",
    imageUrl: "https://images.unsplash.com/photo-1583391733958-d25e07fac662?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 4,
    name: "Festive Kids Collection",
    price: "₹1,800",
    imageUrl: "https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=800&auto=format&fit=crop"
  }
];

export function Catalogue() {
  const { data: products, isLoading } = useProducts();

  // Prefer DB products, fallback to beautiful defaults if empty
  const displayProducts = products && products.length > 0 ? products : FALLBACK_PRODUCTS;

  const getWhatsAppUrl = (productName: string) => {
    const phoneNumber = "919876543210"; // Shop phone number
    const message = `Hello Indian Cloth House, I am interested in this product: ${productName}`;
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
              Browse through our handpicked selection of premium clothing. See something you like? Order directly via WhatsApp.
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
                <div className="h-12 bg-muted rounded-full w-full mt-2" />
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
                {/* Image Container */}
                <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="font-display text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-lg font-medium text-foreground/80 mb-6 flex-grow">
                    {product.price}
                  </p>
                  
                  <a
                    href={getWhatsAppUrl(product.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-[#25D366]/10 text-[#128C7E] font-semibold rounded-xl hover:bg-[#25D366] hover:text-white transition-all duration-300"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Order on WhatsApp
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
