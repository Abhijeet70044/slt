import { Link } from "react-router-dom";
import { Zap, Mail, Phone, MapPin, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-amber-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg shadow-amber-500/40">
                <Zap className="w-5 h-5 text-white fill-white" />
              </div>
              <div>
                <p className="text-white font-bold text-base leading-tight">Surya Lighting</p>
                <p className="text-amber-400 text-sm leading-tight">AV & UV Technologies</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Dedicated to providing innovative & smart lighting solutions, energy-efficient and high productive electrical
              items for residential, commercial, infrastructural and industrial applications.
            </p>
            <p className="text-gray-500 text-xs mt-4">Established in 2013 · Trusted by thousands</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: "Home", path: "/" },
                { label: "About Us", path: "/about" },
                { label: "Products", path: "/products" },
                { label: "Contact", path: "/contact" },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-amber-400 text-sm transition-colors duration-200 flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-amber-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Contact Us</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:Sales@suryalightinguv.com"
                  className="flex items-start gap-2.5 text-gray-400 hover:text-amber-400 transition-colors text-sm group"
                >
                  <Mail className="w-4 h-4 mt-0.5 shrink-0 text-amber-500 group-hover:text-amber-400" />
                  Sales@suryalightinguv.com
                </a>
              </li>
              <li>
                <a
                  href="mailto:Admin@suryalightinguv.com"
                  className="flex items-start gap-2.5 text-gray-400 hover:text-amber-400 transition-colors text-sm group"
                >
                  <Mail className="w-4 h-4 mt-0.5 shrink-0 text-amber-500 group-hover:text-amber-400" />
                  Admin@suryalightinguv.com
                </a>
              </li>
              <li>
                <a
                  href="tel:9716547040"
                  className="flex items-start gap-2.5 text-gray-400 hover:text-amber-400 transition-colors text-sm group"
                >
                  <Phone className="w-4 h-4 mt-0.5 shrink-0 text-amber-500 group-hover:text-amber-400" />
                  +91 97165 47040
                </a>
              </li>
              <li>
                <a
                  href="https://goo.gl/maps/7T4LAy9UAgvwrCiS8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 text-gray-400 hover:text-amber-400 transition-colors text-sm group"
                >
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-amber-500 group-hover:text-amber-400" />
                  <span>
                    1933, Katra Arghara, Near Yes Bank,
                    <br />
                    H.C. Sen Road, Fountain Chowk,
                    <br />
                    Delhi – 110006
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-xs">
            © {new Date().getFullYear()} Surya Lighting AV & UV Technologies. All rights reserved.
          </p>
          <a
            href="https://goo.gl/maps/7T4LAy9UAgvwrCiS8"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-amber-500 hover:text-amber-400 text-xs transition-colors"
          >
            View on Google Maps <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
