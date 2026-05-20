import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Globe, MessageCircle, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">DC</span>
              </div>
              <span className="text-xl font-bold text-white">Dream Card</span>
            </Link>
            <p className="text-sm text-gray-400">
              Creating heartfelt moments through beautiful, handcrafted greeting cards for every occasion.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-pink-500 transition-colors">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-pink-500 transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-pink-500 transition-colors">
                <Heart className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm text-gray-400 hover:text-pink-500 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-sm text-gray-400 hover:text-pink-500 transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/cart" className="text-sm text-gray-400 hover:text-pink-500 transition-colors">
                  Cart
                </Link>
              </li>
              <li>
                <Link to="/orders" className="text-sm text-gray-400 hover:text-pink-500 transition-colors">
                  My Orders
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-semibold mb-4">Categories</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/products?category=Birthday" className="text-sm text-gray-400 hover:text-pink-500 transition-colors">
                  Birthday Cards
                </Link>
              </li>
              <li>
                <Link to="/products?category=Wedding" className="text-sm text-gray-400 hover:text-pink-500 transition-colors">
                  Wedding Cards
                </Link>
              </li>
              <li>
                <Link to="/products?category=Holiday" className="text-sm text-gray-400 hover:text-pink-500 transition-colors">
                  Holiday Cards
                </Link>
              </li>
              <li>
                <Link to="/products?category=Thank You" className="text-sm text-gray-400 hover:text-pink-500 transition-colors">
                  Thank You Cards
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <MapPin className="w-4 h-4 text-pink-500 flex-shrink-0" />
                123 Card Street, Creative City, CC 12345
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Phone className="w-4 h-4 text-pink-500 flex-shrink-0" />
                +1 (555) 123-4567
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Mail className="w-4 h-4 text-pink-500 flex-shrink-0" />
                hello@dreamcard.com
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} Dream Card. All rights reserved. Made with ❤️ by 
            <a href="https://www.codealpha.tech" target="_blank" rel="noopener noreferrer" className="text-pink-500 hover:text-pink-400 ml-1">
              codealpha.tech
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
