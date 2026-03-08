import { motion } from "framer-motion";
import { Phone, MapPin, MessageCircle } from "lucide-react";

export function Contact() {
  const phoneNumber = "919876543210";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=Hello%20Indian%20Cloth%20House,%20I%20have%20an%20inquiry.`;

  return (
    <section id="contact" className="py-20 bg-background relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, black 1px, transparent 0)", backgroundSize: "32px 32px" }}></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-card rounded-3xl p-8 sm:p-16 shadow-xl border border-border/60"
        >
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-foreground mb-6">
            Get In Touch
          </h2>
          <p className="text-lg text-foreground/70 mb-12 max-w-2xl mx-auto">
            Have questions about a specific product, bulk orders, or tailoring services? Reach out to us instantly.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 mb-12">
            <div className="flex flex-col items-center gap-3">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground/60 uppercase tracking-wider mb-1">Call Us</p>
                <p className="text-lg font-bold text-foreground">+91 98765 43210</p>
              </div>
            </div>

            <div className="hidden sm:block w-px h-16 bg-border"></div>

            <div className="flex flex-col items-center gap-3">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground/60 uppercase tracking-wider mb-1">Address</p>
                <p className="text-lg font-bold text-foreground">Heritage Market, Delhi</p>
              </div>
            </div>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#25D366] text-white text-lg font-bold rounded-full shadow-lg shadow-[#25D366]/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <MessageCircle className="w-6 h-6" />
            Chat with us on WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
