import React from 'react';
import { Link } from 'react-router-dom';
import { HeartPulse, Phone, Mail, MapPin, Shield, Clock } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 text-slate-400 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-teal-400 flex items-center justify-center text-slate-950 shadow-md shadow-brand-500/20">
                <HeartPulse className="w-6 h-6" />
              </div>
              <span className="text-xl font-extrabold text-white">
                Kinetic<span className="text-brand-400">Age</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Premier Senior Wellness & Mobility Programs designed to preserve independence, strengthen balance, and promote active living for older adults.
            </p>
            <div className="flex items-center gap-2 text-xs text-brand-400 font-medium">
              <Shield className="w-4 h-4 text-brand-400" />
              Certified Senior Healthcare Practitioners
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-sm font-bold uppercase tracking-wider mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-brand-400 transition-colors">
                  Home Page
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-brand-400 transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/book-slot" className="hover:text-brand-400 transition-colors">
                  Book A Slot
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-brand-400 transition-colors">
                  Client Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Senior Services */}
          <div>
            <h3 className="text-white text-sm font-bold uppercase tracking-wider mb-4">Specialized Programs</h3>
            <ul className="space-y-2.5 text-sm">
              <li>Physiotherapy & Joint Relief</li>
              <li>Fall Prevention Training</li>
              <li>Mobility & Gait Assessment</li>
              <li>Senior Yoga & Flexibility</li>
              <li>Post-Rehab Restoration</li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="space-y-3">
            <h3 className="text-white text-sm font-bold uppercase tracking-wider mb-4">Contact & Hours</h3>
            <div className="flex items-center gap-3 text-sm">
              <Phone className="w-4 h-4 text-brand-400 shrink-0" />
              <span>+1 (800) 555-KINETIC</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Mail className="w-4 h-4 text-brand-400 shrink-0" />
              <span>support@kineticage.com</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <MapPin className="w-4 h-4 text-brand-400 shrink-0" />
              <span>742 Wellness Blvd, Medical Center</span>
            </div>
            <div className="flex items-start gap-3 text-sm pt-2 text-slate-400">
              <Clock className="w-4 h-4 text-brand-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-slate-300 font-medium">Mon - Sat: 8:00 AM - 6:00 PM</p>
                <p className="text-xs text-slate-500">Sunday: Closed</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} KineticAge Wellness Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-400 cursor-pointer">Accessibility</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
