import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Github, X as XIcon, Linkedin, MapPin, Clock, Phone } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center text-white font-bold">
                TS
              </div>
              <span className="font-bold text-xl text-white tracking-tight">Trip<span className="text-primary-400">Sphere</span></span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs mb-4">
              Discover, plan, and join community-driven trips with fellow travelers around the world.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-xl hover:bg-slate-800 transition-colors" aria-label="Email">
                <Mail className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 rounded-xl hover:bg-slate-800 transition-colors" aria-label="Twitter">
                <XIcon className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 rounded-xl hover:bg-slate-800 transition-colors" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 rounded-xl hover:bg-slate-800 transition-colors" aria-label="GitHub">
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Platform</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/explore" className="hover:text-primary-400 transition-colors">Explore Trips</Link></li>
              <li><Link to="/create-trip" className="hover:text-primary-400 transition-colors">Create a Trip</Link></li>
              <li><Link to="/dashboard" className="hover:text-primary-400 transition-colors">Dashboard</Link></li>
              <li><Link to="/notifications" className="hover:text-primary-400 transition-colors">Notifications</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Community</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="#" className="hover:text-primary-400 transition-colors">Travel Guides</Link></li>
              <li><Link to="#" className="hover:text-primary-400 transition-colors">Safety Tips</Link></li>
              <li><Link to="#" className="hover:text-primary-400 transition-colors">Travel Stories</Link></li>
              <li><Link to="#" className="hover:text-primary-400 transition-colors">Meet Travellers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Company</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="#" className="hover:text-primary-400 transition-colors">About Us</Link></li>
              <li><Link to="#" className="hover:text-primary-400 transition-colors">Careers</Link></li>
              <li><Link to="#" className="hover:text-primary-400 transition-colors">Press</Link></li>
              <li><Link to="#" className="hover:text-primary-400 transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm">
            © {new Date().getFullYear()} TripSphere. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-2 rounded-xl hover:bg-slate-800 transition-colors" aria-label="Email">
              <Mail className="h-5 w-5" />
            </a>
            <a href="#" className="p-2 rounded-xl hover:bg-slate-800 transition-colors" aria-label="Twitter">
              <XIcon className="h-5 w-5" />
            </a>
            <a href="#" className="p-2 rounded-xl hover:bg-slate-800 transition-colors" aria-label="LinkedIn">
              <Linkedin className="h-5 w-5" />
            </a>
            <a href="#" className="p-2 rounded-xl hover:bg-slate-800 transition-colors" aria-label="GitHub">
              <Github className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};