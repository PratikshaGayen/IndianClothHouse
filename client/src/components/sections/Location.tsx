import { motion } from "framer-motion";

export function Location() {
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
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.06214151741!2d77.21855631508253!3d28.627902482419515!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd37b741d057%3A0xcde1980350d77196!2sConnaught%20Place%2C%20New%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1689945000000!5m2!1sen!2sin"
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
