import { Heart, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="bg-earth-brown py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Heart className="h-6 w-6 text-warm-amber fill-warm-amber" />
              <span className="font-display text-lg font-bold text-warm-cream">
                Paws & Hearts
              </span>
            </div>
            <p className="font-body text-sm text-warm-cream/60 leading-relaxed">
              Dedicated to rescuing and rehoming animals since 2010. Every life matters.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-sm font-bold text-warm-cream mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {["About Us", "Programs", "Adopt", "Donate", "Volunteer"].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="font-body text-sm text-warm-cream/60 hover:text-warm-amber transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-display text-sm font-bold text-warm-cream mb-4">
              Programs
            </h4>
            <ul className="space-y-2">
              {["Animal Rescue", "Medical Care", "Foster Program", "Education", "Spay & Neuter"].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="font-body text-sm text-warm-cream/60 hover:text-warm-amber transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-sm font-bold text-warm-cream mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-warm-amber" />
                <span className="font-body text-sm text-warm-cream/60">
                  hello@pawsandhearts.org
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-warm-amber" />
                <span className="font-body text-sm text-warm-cream/60">
                  (555) 123-4567
                </span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-warm-amber mt-0.5" />
                <span className="font-body text-sm text-warm-cream/60">
                  123 Rescue Lane,
                  <br />
                  Woodland Hills, CA 91364
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-warm-cream/10 pt-8 text-center">
          <p className="font-body text-xs text-warm-cream/40">
            © 2025 Paws & Hearts Animal Charity. All rights reserved. EIN: 12-3456789
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
