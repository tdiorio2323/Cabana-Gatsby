
import React from 'react';
import { Link } from 'react-router-dom';

const SiteFooter: React.FC = () => {
  return (
    <footer className="border-t border-white/10 py-12 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <Link to="/" className="text-4xl font-black tracking-tighter uppercase chrome-text animate-shimmer">
            C
          </Link>
          <span className="text-sm text-neutral-400">
            &copy; {new Date().getFullYear()} Cabana. All rights reserved.
          </span>
        </div>
        <nav className="flex items-center gap-6 text-sm text-neutral-300">
          <Link to="/about" className="hover:text-white transition-colors">About</Link>
          <Link to="/waitlist" className="hover:text-white transition-colors">Join</Link>
          <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
          <Link to="/terms" className="hover:text-white transition-colors">Terms</Link>
        </nav>
      </div>
    </footer>
  );
};

export default SiteFooter;
