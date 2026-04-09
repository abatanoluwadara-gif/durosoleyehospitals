import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Mail, MapPin, Menu, X, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Departments', path: '/departments' },
  { name: 'Services', path: '/services' },
  { name: 'Contact Us', path: '/contact' },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Emergency Banner */}
      <div className="bg-red-600 text-white py-1 px-4 text-center text-xs sm:text-sm font-medium">
        <span className="flex items-center justify-center gap-2">
          <Phone size={14} className="animate-pulse" />
          24/7 Emergency Line: <a href="tel:08089276541" className="hover:underline font-bold">08089276541</a>
        </span>
      </div>

      {/* Top Bar */}
      <div className="hidden md:block bg-slate-50 border-b border-slate-200 py-2 px-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-xs text-slate-600">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <MapPin size={14} className="text-blue-600" />
              12 Allen Avenue, Ikeja, Lagos
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={14} className="text-blue-600" />
              Mon-Sat: 8am-8pm, Sun: Emergency Only
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a href="mailto:info@durosoleyehospital.com" className="flex items-center gap-1.5 hover:text-blue-600 transition-colors">
              <Mail size={14} className="text-blue-600" />
              info@durosoleyehospital.com
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className={`transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-3' : 'bg-white py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center">
          <Link to="/" className="flex flex-col">
            <span className="text-xl sm:text-2xl font-bold text-blue-900 tracking-tight leading-none">
              DURO SOLEYE
            </span>
            <span className="text-[10px] sm:text-xs font-semibold text-blue-600 tracking-[0.2em] uppercase mt-1">
              Hospital Ikeja
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-blue-600 ${
                  location.pathname === link.path ? 'text-blue-600' : 'text-slate-700'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/book-appointment"
              className="bg-blue-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 active:scale-95"
            >
              Book Appointment
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 right-0 bg-white border-t border-slate-100 shadow-xl"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-lg font-medium ${
                    location.pathname === link.path ? 'text-blue-600' : 'text-slate-700'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/book-appointment"
                className="bg-blue-600 text-white px-6 py-3 rounded-xl text-center font-semibold hover:bg-blue-700 transition-colors mt-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Book Appointment
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
