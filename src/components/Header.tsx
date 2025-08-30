import { useState } from 'react';
import { Menu, X, Plane } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-2 rounded-lg">
              <Plane className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">Ground FlexJet</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#services" className="hover:text-blue-600 transition-colors">Services</a>
            <a href="#route-planner" className="hover:text-blue-600 transition-colors">Plan Route</a>
            <a href="#pricing" className="hover:text-blue-600 transition-colors">Pricing</a>
            <a href="#corporate-enhanced" className="hover:text-blue-600 transition-colors">Corporate</a>
            <a href="#contact" className="hover:text-blue-600 transition-colors">Contact</a>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <a
              href="#contact"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
            >
              Book Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-gray-900" />
            ) : (
              <Menu className="w-6 h-6 text-gray-900" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 py-4">
            <a href="#services" className="block px-3 py-2 hover:bg-gray-100 rounded">Services</a>
            <a href="#route-planner" className="block px-3 py-2 hover:bg-gray-100 rounded">Plan Route</a>
            <a href="#pricing" className="block px-3 py-2 hover:bg-gray-100 rounded">Pricing</a>
            <a href="#corporate-enhanced" className="block px-3 py-2 hover:bg-gray-100 rounded">Corporate</a>
            <a href="#contact" className="block px-3 py-2 hover:bg-gray-100 rounded">Contact</a>
            <a href="#contact" className="block px-3 py-2 bg-blue-600 text-white rounded mt-2">Book Now</a>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;