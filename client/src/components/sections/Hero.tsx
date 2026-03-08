import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        {/* elegant clothing/fabric macro shot */}
        <img
          src="https://lh3.googleusercontent.com/p/AF1QipPqdYbY3WjO3nWeNdLBo0GkuVTcfQWlrB4CvIcW=s1360-w1360-h1020-rw"
          alt="Indian Cloth House storefront"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-semibold tracking-wider mb-6">
              ESTABLISHED QUALITY
            </span>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground leading-[1.1] mb-6">
              Indian Cloth <br />
              <span className="text-primary">House</span>
            </h1>
            <p className="text-lg sm:text-xl text-foreground/80 mb-10 max-w-lg leading-relaxed">
              Quality clothing for every occasion. Discover our premium collection of traditional and modern wear.
            </p>
            
            <a
              href="#catalogue"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-medium rounded-full shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              View Collection
              <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
