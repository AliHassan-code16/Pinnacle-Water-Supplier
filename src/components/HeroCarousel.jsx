import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './HeroCarousel.css';

import logoImg from '../assets/Logo.jpeg';
import poster1 from '../assets/Poster 1.jpeg';
import poster2 from '../assets/Poster 2.jpeg';
import poster3 from '../assets/Poster 3.jpeg';

const slides = [
  { id: 0, src: logoImg, alt: 'Pinnacle Water Supplier Logo' },
  { id: 1, src: poster1, alt: 'Pinnacle Water Supplier - Premium 19L Water Delivery' },
  { id: 2, src: poster2, alt: 'Pinnacle Water Supplier - Drink Quality Water, Live Quality Life' },
  { id: 3, src: poster3, alt: 'Pinnacle Water Supplier - Mineral Water Label' },
];

const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 0,
    scale: 0.95,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
  exit: (direction) => ({
    x: direction > 0 ? '-100%' : '100%',
    opacity: 0,
    scale: 0.95,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export default function HeroCarousel() {
  const [[current, direction], setCurrent] = useState([0, 1]);

  const paginate = useCallback((newDirection) => {
    setCurrent(([prev]) => {
      const next = (prev + newDirection + slides.length) % slides.length;
      return [next, newDirection];
    });
  }, []);

  // Auto-advance every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => paginate(1), 4000);
    return () => clearInterval(timer);
  }, [paginate]);

  const goToSlide = (index) => {
    setCurrent(([prev]) => [index, index > prev ? 1 : -1]);
  };

  return (
    <section className="hero-carousel" id="home">
      <div className="hero-carousel__viewport">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={current}
            className="hero-carousel__slide"
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
          >
            <img
              src={slides[current].src}
              alt={slides[current].alt}
              className="hero-carousel__image"
              draggable={false}
            />
            <div className="hero-carousel__overlay" />
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows */}
        <button
          className="hero-carousel__arrow hero-carousel__arrow--prev"
          onClick={() => paginate(-1)}
          aria-label="Previous slide"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <button
          className="hero-carousel__arrow hero-carousel__arrow--next"
          onClick={() => paginate(1)}
          aria-label="Next slide"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M9 6L15 12L9 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        {/* Dots */}
        <div className="hero-carousel__dots">
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              className={`hero-carousel__dot ${i === current ? 'hero-carousel__dot--active' : ''}`}
              onClick={() => goToSlide(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        {/* Progress bar */}
        <div className="hero-carousel__progress">
          <motion.div
            className="hero-carousel__progress-bar"
            key={current}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 4, ease: 'linear' }}
          />
        </div>
      </div>
    </section>
  );
}
