import { motion } from "framer-motion";
import { Phone, MapPin, Clock } from "lucide-react";

export function Contact() {
  const phoneNumber = "919876543210";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=Hello%20Indian%20Cloth%20House,%20I%20have%20an%20inquiry.`;
  const mapsUrl =
    "https://www.google.com/maps/place/Indian+Cloth+House+-+Best+Garments+Shop+in+Sonarpur/@22.4421777,88.4221537,15z/data=!3m1!4b1!4m6!3m5!1s0x3a02726155ea49ab:0x36eb80311b00c99d!8m2!3d22.442178!4d88.4324534!16s%2Fg%2F1tjwg4l7";

  return (
    <section id="contact" className="py-20 lg:py-28 bg-background relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 2px 2px, black 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-card/95 rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl border border-border/70 backdrop-blur-sm"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
            <div>
              <p className="inline-block text-xs tracking-[0.22em] uppercase font-semibold text-primary bg-primary/10 rounded-full px-3 py-1 mb-4">
                Contact
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4 leading-tight">
                Let&apos;s Plan Your
                <span className="text-primary italic"> Perfect Outfit</span>
              </h2>
              <p className="text-lg text-foreground/75 mb-8 max-w-xl">
                Reach us for product inquiries, festive shopping, or custom needs.
                We reply quickly on WhatsApp and calls during business hours.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 px-6 py-4 bg-[#25D366] text-white font-semibold rounded-2xl shadow-lg shadow-[#25D366]/30 hover:-translate-y-0.5 hover:shadow-xl transition-all"
                >
                  <img
                    src="/whatsapp-logo.png"
                    alt="WhatsApp"
                    className="w-5 h-5 object-contain"
                  />
                  Order on WhatsApp
                </a>
                <a
                  href={`tel:+${phoneNumber}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-primary text-primary-foreground font-semibold rounded-2xl shadow-lg shadow-primary/25 hover:-translate-y-0.5 hover:shadow-xl transition-all"
                >
                  <Phone className="w-5 h-5" />
                  Call Now
                </a>
              </div>

              <p className="text-sm text-foreground/60 mt-5">
                Phone: +91 9999999999
              </p>
            </div>

            <div className="bg-background rounded-2xl border border-border p-6 sm:p-7 space-y-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs tracking-[0.2em] uppercase font-semibold text-foreground/60 mb-1">
                    Visit Store
                  </p>
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-foreground font-semibold leading-relaxed hover:text-primary transition-colors"
                  >
                    Indian Cloth House, Sonarpur, West Bengal
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs tracking-[0.2em] uppercase font-semibold text-foreground/60 mb-2">
                    Business Hours
                  </p>
                  <p className="text-foreground/80">Monday - Saturday: 10:00 AM - 9:00 PM</p>
                  <p className="text-foreground/80">Sunday: 11:00 AM - 8:00 PM</p>
                </div>
              </div>

              <div className="rounded-xl bg-primary/5 border border-primary/15 p-4">
                <p className="text-sm text-foreground/75">
                  Need bulk orders or quick fabric availability?
                </p>
                <p className="font-semibold text-primary mt-1">
                  Message us on WhatsApp for the fastest response.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
