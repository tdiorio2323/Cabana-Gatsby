
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './src/pages/HomePage';
import WaitlistPage from './src/pages/WaitlistPage';
import MembershipPage from './src/pages/MembershipPage';
import AboutPage from './src/pages/AboutPage';
import ContactPage from './src/pages/ContactPage';
import TermsPage from './src/pages/TermsPage';
import SiteFooter from './components/SiteFooter';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <div className="relative overflow-x-hidden font-sans">
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/waitlist" element={<WaitlistPage />} />
            <Route path="/membership" element={<MembershipPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/terms" element={<TermsPage />} />
          </Routes>
        </main>
        <SiteFooter />
      </div>
    </BrowserRouter>
  );
};

export default App;
