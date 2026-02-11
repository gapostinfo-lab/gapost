
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Services from './components/Services';
import BookingEstimator from './components/BookingEstimator';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <section id="home">
          <Hero />
        </section>
        <section id="about" className="py-20 bg-white">
          <Features />
        </section>
        <section id="services" className="py-20 bg-slate-50">
          <Services />
        </section>
        <section id="quote" className="py-20 bg-blue-900 text-white">
          <BookingEstimator />
        </section>
        <section id="testimonials" className="py-20 bg-white">
          <Testimonials />
        </section>
        <section id="contact" className="py-20 bg-slate-50">
          <Contact />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
