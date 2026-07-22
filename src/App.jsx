import './App.css';
import Navbar from './components/Navbar';
import HeroCarousel from './components/HeroCarousel';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Analytics } from "@vercel/analytics/react";

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <HeroCarousel />
        <div className="section-divider"></div>
        <Hero />
        <div className="section-divider"></div>
        <About />
        <div className="section-divider"></div>
        <Services />
        <div className="section-divider"></div>
        <WhyChooseUs />
        <div className="section-divider"></div>
        <Testimonials />
        <div className="section-divider"></div>
        <Contact />
      </main>
      <Footer />
      <SpeedInsights />
      <Analytics />
    </div>
  );
}

export default App;
