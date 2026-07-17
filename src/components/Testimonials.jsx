import { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import './Testimonials.css';

const testimonials = [
  {
    name: 'Sarah Ahmed',
    role: 'Homemaker',
    text: "Switching to Pinnacle Water Supplier was the best decision for my family. The water tastes incredibly pure, and the delivery is always on time. I never worry about water quality anymore!",
    rating: 5,
    avatar: 'SA',
  },
  {
    name: 'Usman Khan',
    role: 'Restaurant Owner',
    text: "As a restaurant owner, water quality directly impacts my food. Pinnacle Water Supplier's commercial supply has been flawless — consistent purity and reliable daily deliveries.",
    rating: 5,
    avatar: 'UK',
  },
  {
    name: 'Fatima Ali',
    role: 'Office Manager',
    text: "Our office of 50 people relies on Pinnacle Water Supplier. The team loves the taste, and the quality reports give us complete peace of mind. Highly recommended!",
    rating: 5,
    avatar: 'FA',
  },
  {
    name: 'Ahmed Raza',
    role: 'Fitness Trainer',
    text: "Hydration is key in my profession. Pinnacle Water Supplier's purity is unmatched and their flexible plans let me order exactly what I need. Top-notch service!",
    rating: 5,
    avatar: 'AR',
  },
  {
    name: 'Hira Malik',
    role: 'Healthcare Professional',
    text: "I recommend Pinnacle Water Supplier to all my patients. Their lab-certified purity standards are impressive, and they genuinely care about health. Outstanding quality!",
    rating: 5,
    avatar: 'HM',
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="section testimonials" ref={ref}>
      <div className="container">
        <motion.div
          className="testimonials__header text-center"
          variants={container}
          initial="hidden"
          animate={isInView ? 'show' : 'hidden'}
        >
          <motion.span className="section-label" variants={fadeUp}>Testimonials</motion.span>
          <motion.h2 className="section-title" variants={fadeUp}>
            What Our Customers{' '}
            <span className="text-gradient">Are Saying</span>
          </motion.h2>
          <motion.p className="section-subtitle mx-auto" variants={fadeUp}>
            Real stories from real people who made the switch to Pinnacle Water Supplier.
          </motion.p>
        </motion.div>

        <motion.div
          className="testimonials__carousel"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              className="testimonials__card glass-card"
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
            >
              <div className="testimonials__stars">
                {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                  <svg key={i} width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path
                      d="M9 1.5L11.3 6.2L16.5 6.9L12.75 10.5L13.6 15.7L9 13.2L4.4 15.7L5.25 10.5L1.5 6.9L6.7 6.2L9 1.5Z"
                      fill="#FFD700"
                    />
                  </svg>
                ))}
              </div>
              <p className="testimonials__text">"{testimonials[current].text}"</p>
              <div className="testimonials__author">
                <div className="testimonials__avatar">{testimonials[current].avatar}</div>
                <div>
                  <div className="testimonials__name">{testimonials[current].name}</div>
                  <div className="testimonials__role">{testimonials[current].role}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="testimonials__dots">
            {testimonials.map((_, i) => (
              <button
                key={i}
                className={`testimonials__dot ${i === current ? 'testimonials__dot--active' : ''}`}
                onClick={() => setCurrent(i)}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
