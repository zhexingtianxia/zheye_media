import React from 'react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { CaseGallery } from '../components/CaseGallery';
import { Services } from '../components/Services';
import { About } from '../components/About';
import { Footer } from '../components/Footer';
import { FloatingContact } from '../components/FloatingContact';

export const Home = () => {
  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-50 font-sans text-gray-900 antialiased selection:bg-[#c82e29] selection:text-white transition-colors duration-300 dark:bg-zinc-950 dark:text-zinc-100">
      <Navbar />
      <main>
        <Hero />
        <CaseGallery />
        <Services />
        <About />
      </main>
      <Footer />
      <FloatingContact />
    </div>
  );
};
