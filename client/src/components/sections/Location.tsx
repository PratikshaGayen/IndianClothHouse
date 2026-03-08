import { motion } from "framer-motion";

export function Location() {
  const mapsUrl =
    "https://www.google.com/maps/place/Indian+Cloth+House+-+Best+Garments+Shop+in+Sonarpur/@22.4421777,88.4221537,15z/data=!3m1!4b1!4m6!3m5!1s0x3a02726155ea49ab:0x36eb80311b00c99d!8m2!3d22.442178!4d88.4324534!16s%2Fg%2F1tjwg4l7";
  const mapsEmbedUrl =
    "https://www.google.com/maps?q=Indian+Cloth+House+-+Best+Garments+Shop+in+Sonarpur&output=embed";

  return (
    <section id="location" className="py-20 lg:py-32 bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div 
            className="lg:col-span-4"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-4xl font-bold text-foreground mb-4">
              Visit Our <span className="text-primary italic">Store</span>
            </h2>
            <p className="text-lg text-foreground/80 mb-6">
              Experience the quality of our fabrics firsthand. Our doors are open 7 days a week.
            </p>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex text-primary font-semibold hover:underline mb-6"
            >
              Open in Google Maps
            </a>
            <div className="space-y-4 text-foreground/70">
              <p><strong>Monday - Saturday:</strong> 10:00 AM - 9:00 PM</p>
              <p><strong>Sunday:</strong> 11:00 AM - 8:00 PM</p>
            </div>
          </motion.div>

          <motion.div 
            className="lg:col-span-8 h-[400px] sm:h-[500px] w-full rounded-3xl overflow-hidden shadow-2xl border border-border"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Embedded Google Map */}
            <iframe
              title="Indian Cloth House Location"
              src={mapsEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale-[20%] contrast-125"
            ></iframe>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
