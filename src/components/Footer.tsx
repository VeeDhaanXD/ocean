import { Anchor, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Anchor className="h-8 w-8 text-accent" />
              <span className="font-playfair text-2xl font-bold">Oceanic Charters</span>
            </div>
            <p className="font-poppins text-primary-foreground/80 mb-6 max-w-md">
              Experience luxury on the ocean. Creating unforgettable moments since 2010. Anchored in Excellence.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-accent transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-playfair text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 font-poppins text-sm">
              <li>
                <a href="#explore" className="hover:text-accent transition-colors">Explore</a>
              </li>
              <li>
                <a href="#packages" className="hover:text-accent transition-colors">Packages</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-accent transition-colors">Gallery</a>
              </li>
              <li>
                <a href="#booking" className="hover:text-accent transition-colors">Book Now</a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-playfair text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 font-poppins text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 shrink-0 text-accent" />
                <span>Marina Bay Harbor, Suite 100</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-accent" />
                <a href="tel:+15551234567" className="hover:text-accent transition-colors">
                  +1 (555) 123-4567
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-accent" />
                <a href="mailto:sail@oceaniccharters.com" className="hover:text-accent transition-colors">
                  sail@oceaniccharters.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Map placeholder */}
        

        {/* Copyright */}
        <div className="pt-8 border-t border-primary-foreground/20 text-center">
          <p className="font-poppins text-sm text-primary-foreground/70">
            © 2025 Oceanic Charters. Anchored in Excellence.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
