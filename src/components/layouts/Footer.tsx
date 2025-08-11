// /components/Footer.tsx
import React from "react";
import { FiMail } from "react-icons/fi"; // Using an icon from react-icons
import Logo from "../logo/Logo";
// For cleaner code, we can define the links as arrays of objects
const quickLinks = [
  { name: "Home", href: "/" },
  { name: "All Stores", href: "/stores" },
  { name: "My Orders", href: "/orders" },
  { name: "Shopping Cart", href: "/cart" },
];

const supportLinks = [
  { name: "Help Center", href: "/help" },
  { name: "Contact Us", href: "/contact" },
  { name: "FAQs", href: "/faq" },
  { name: "Terms of Service", href: "/terms" },
];

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#101827] text-gray-300">
      <div className="container mx-auto px-6 py-12">
        {/* Top section with columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: Store Info */}
          <div className="lg:col-span-1">
            <div className="flex items-end justify-items-start space-x-3 mb-4">
              <div>
                <Logo />
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              Campus marketplace connecting students with multiple stores for
              convenient delivery directly to your classroom.
            </p>
            <a
              href="mailto:support@mustore.edu"
              className="flex items-center space-x-2 text-sm hover:text-white transition-colors duration-300"
            >
              <FiMail className="h-4 w-4" />
              <span>support@mustore.edu</span>
            </a>
          </div>

          {/* Spacer for medium screens */}
          <div className="hidden md:block lg:hidden"></div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="hover:text-white transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Support */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Support</h3>
            <ul className="space-y-3">
              {supportLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="hover:text-white transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom section with copyright and policy links */}
        <div className="mt-12 pt-8 border-t border-gray-700 flex flex-col sm:flex-row justify-between items-center text-sm">
          <p>&copy; {new Date().getFullYear()} MUHub. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <a
              href="/privacy"
              className="hover:text-white transition-colors duration-300"
            >
              Privacy Policy
            </a>
            <a
              href="/cookies"
              className="hover:text-white transition-colors duration-300"
            >
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
