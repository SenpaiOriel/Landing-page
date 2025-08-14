import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Screens from './components/Screens';
import Download from './components/Download';
import CTA from './components/CTA';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import './App.css';

function App() {
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <div className="App">
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Screens />
        <Download />
        <CTA />
      </main>
      <Footer year={year} />
    </div>
  );
}

export default App;
