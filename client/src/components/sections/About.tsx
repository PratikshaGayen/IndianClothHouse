import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-20 lg:py-32 bg-card relative">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* boutique interior / tailor shop */}
            <img
              src="https://lh3.googleusercontent.com/gps-cs-s/AHVAwerLA8fjFD9nRFGdJj1eHl8vb9PFUxR83JI9mAbMmVWKgMX3pwB1LMcsWQaeUN6-pTBtbyz7_TT_PpeyQY45f2Y5z9LFJepuNASMpAszTzSepGUIpf8kkFYeheA8X4KhokYIDeI=s1600"
              alt="Inside Indian Cloth House"
              className="rounded-2xl shadow-2xl object-cover h-[500px] w-full"
            />
            <div className="absolute -bottom-8 -right-8 bg-background p-6 rounded-2xl shadow-xl hidden md:block">
              <p className="font-display text-4xl font-bold text-primary mb-1">+54</p>
              <p className="text-sm font-medium text-foreground/70 uppercase tracking-wider">Years of Trust</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-6">
              A Legacy of <span className="text-primary italic">Elegance</span>
            </h2>
            <div className="w-20 h-1 bg-primary mb-8 rounded-full" />
            
            <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
              Welcome to Indian Cloth House, where tradition meets contemporary style. We take pride in offering an exquisite selection of high-quality clothing that celebrates the rich heritage of Indian textiles.
            </p>
            <p className="text-lg text-foreground/80 mb-8 leading-relaxed">
              Whether you are looking for festive attire or daily wear, our curated collections cater to the entire family. We offer beautiful, comfortable, and durable clothing for <strong className="text-foreground">men, women, and kids</strong>.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-border">
              <div>
                <h4 className="font-display font-bold text-xl text-primary mb-2">Women</h4>
                <p className="text-sm text-foreground/70">Sarees, Lehengas & Kurtis</p>
              </div>
              <div>
                <h4 className="font-display font-bold text-xl text-primary mb-2">Men</h4>
                <p className="text-sm text-foreground/70">Sherwanis & Casual Kurtas</p>
              </div>
              <div>
                <h4 className="font-display font-bold text-xl text-primary mb-2">Kids</h4>
                <p className="text-sm text-foreground/70">Festive & Comfort Wear</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
