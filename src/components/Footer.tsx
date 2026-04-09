import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, ShieldCheck } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand Column */}
        <div className="space-y-6">
          <Link to="/" className="flex flex-col">
            <span className="text-2xl font-bold text-white tracking-tight leading-none">
              DURO SOLEYE
            </span>
            <span className="text-xs font-semibold text-blue-400 tracking-[0.2em] uppercase mt-1">
              Hospital Ikeja
            </span>
          </Link>
          <p className="text-sm leading-relaxed text-slate-400">
            Providing exceptional healthcare services to the Lagos community for over 30 years. Your health and well-being are our top priorities.
          </p>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700">
              <ShieldCheck size={16} className="text-blue-400" />
              <span className="text-[10px] font-bold uppercase tracking-wider">MDCN Accredited</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700">
              <ShieldCheck size={16} className="text-blue-400" />
              <span className="text-[10px] font-bold uppercase tracking-wider">NHIA Provider</span>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Navigation</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/" className="hover:text-blue-400 transition-colors">Home</Link></li>
            <li><Link to="/departments" className="hover:text-blue-400 transition-colors">Departments</Link></li>
            <li><Link to="/services" className="hover:text-blue-400 transition-colors">Services</Link></li>
            <li><Link to="/book-appointment" className="hover:text-blue-400 transition-colors">Book Appointment</Link></li>
            <li><Link to="/contact" className="hover:text-blue-400 transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        {/* Departments */}
        <div>
          <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Departments</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/departments" className="hover:text-blue-400 transition-colors">Dermatology</Link></li>
            <li><Link to="/departments" className="hover:text-blue-400 transition-colors">Paediatrics</Link></li>
            <li><Link to="/departments" className="hover:text-blue-400 transition-colors">Ultrasound</Link></li>
            <li><Link to="/departments" className="hover:text-blue-400 transition-colors">X-ray & Scans</Link></li>
            <li><Link to="/departments" className="hover:text-blue-400 transition-colors">Surgery</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Contact Us</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-blue-400 shrink-0 mt-0.5" />
              <span>12 Allen Avenue, Ikeja, Lagos, Nigeria</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-blue-400 shrink-0" />
              <a href="tel:08089276541" className="hover:text-blue-400 transition-colors">08089276541</a>
            </li>
            <li className="flex items-center gap-3 text-red-400 font-semibold">
              <Phone size={18} className="shrink-0" />
              <a href="tel:08089276541" className="hover:underline">Ambulance: 08089276541</a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-blue-400 shrink-0" />
              <a href="mailto:info@durosoleyehospital.com" className="hover:text-blue-400 transition-colors">info@durosoleyehospital.com</a>
            </li>
          </ul>
          <div className="flex gap-4 mt-8">
            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-all text-white">
              <Facebook size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-400 transition-all text-white">
              <Twitter size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-pink-600 transition-all text-white">
              <Instagram size={18} />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
        <p>© {currentYear} Duro Soleye Hospital. All rights reserved.</p>
        <div className="flex gap-6">
          <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link to="#" className="hover:text-white transition-colors">Terms of Use</Link>
        </div>
      </div>
    </footer>
  );
}
