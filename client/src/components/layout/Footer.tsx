import { MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const mapsUrl =
    "https://www.google.com/maps/place/Indian+Cloth+House+-+Best+Garments+Shop+in+Sonarpur/@22.4421777,88.4221537,15z/data=!3m1!4b1!4m6!3m5!1s0x3a02726155ea49ab:0x36eb80311b00c99d!8m2!3d22.442178!4d88.4324534!16s%2Fg%2F1tjwg4l7";

  return (
    <footer className="bg-foreground text-background py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8">
          
          {/* Brand */}
          <div className="space-y-4">
            <BrandLogo
              imageClassName="h-14"
              textClassName="text-2xl text-background"
            />
            <p className="text-background/70 max-w-sm">
              Bringing you the finest selection of quality clothing for every occasion. Experience elegance and tradition woven together.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4 text-background">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-background/70 hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="text-background/70 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#catalogue" className="text-background/70 hover:text-white transition-colors">Our Collection</a></li>
              <li><a href="#contact" className="text-background/70 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4 text-background">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-background/70">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Indian Cloth House
                  <br />
                  No. 24, Near Sonarpur Bazar, Sonapur Station East Side, Sonarpur Bhangor Road, Sonarpur, Kolkata-700150, West Bengal, India
                </a>
              </li>
              <li className="flex items-center gap-3 text-background/70">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3 text-background/70">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>hello@indianclothhouse.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="mt-12 pt-8 border-t border-background/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-background/50">
          <p>© {currentYear} Indian Cloth House. All rights reserved.</p>
          <p>Designed with elegance.</p>
        </div>
      </div>
    </footer>
  );
}
