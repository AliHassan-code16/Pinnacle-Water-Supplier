import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './Services.css';

const services = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M8 28V16L16 4L24 16V28H8Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
        <path d="M13 28V22C13 20.3 14.3 19 16 19C17.7 19 19 20.3 19 22V28" stroke="currentColor" strokeWidth="2"/>
        <path d="M16 12L16 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Home Delivery',
    description: 'Fresh, pure drinking water delivered right to your doorstep. Schedule daily, weekly, or on-demand deliveries that fit your lifestyle.',
    tag: 'Most Popular',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="4" y="8" width="24" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
        <path d="M4 14H28" stroke="currentColor" strokeWidth="2"/>
        <path d="M12 4V8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M20 4V8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="16" cy="20" r="2" fill="currentColor"/>
      </svg>
    ),
    title: 'Commercial Supply',
    description: 'Keep your office, restaurant, or retail space hydrated. Customized supply plans designed for businesses of all sizes.',
    tag: null,
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="6" y="12" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="2"/>
        <path d="M10 12V10C10 7.8 11.8 6 14 6H18C20.2 6 22 7.8 22 10V12" stroke="currentColor" strokeWidth="2"/>
        <path d="M16 18V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="16" cy="18" r="1.5" fill="currentColor"/>
      </svg>
    ),
    title: 'Bulk Orders',
    description: 'Planning an event or need large-volume supply? Our bulk ordering makes it easy with competitive pricing and guaranteed delivery.',
    tag: 'Best Value',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="10" stroke="currentColor" strokeWidth="2"/>
        <path d="M12 16L15 19L21 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M16 4V6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M16 26V28" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M4 16H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M26 16H28" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Quality Reports',
    description: 'Complete transparency with lab-certified water quality reports. Every batch tested, every result shared — because your health matters.',
    tag: null,
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="services" className="section services" ref={ref}>
      <div className="container">
        <motion.div
          className="services__header text-center"
          variants={container}
          initial="hidden"
          animate={isInView ? 'show' : 'hidden'}
        >
          <motion.span className="section-label" variants={fadeUp}>Our Services</motion.span>
          <motion.h2 className="section-title" variants={fadeUp}>
            Crystal Clear Solutions{' '}
            <span className="text-gradient">for Every Need</span>
          </motion.h2>
          <motion.p className="section-subtitle mx-auto" variants={fadeUp}>
            From homes to enterprises, we provide tailored water supply solutions 
            backed by science and delivered with care.
          </motion.p>
        </motion.div>

        <motion.div
          className="services__grid"
          variants={container}
          initial="hidden"
          animate={isInView ? 'show' : 'hidden'}
        >
          {services.map((service) => (
            <motion.div key={service.title} className="services__card glass-card" variants={fadeUp}>
              {service.tag && <span className="services__tag">{service.tag}</span>}
              <div className="services__icon">{service.icon}</div>
              <h3 className="services__card-title">{service.title}</h3>
              <p className="services__card-desc">{service.description}</p>
              <a href="#contact" className="services__card-link">
                Learn More
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 7H12M12 7L8 3M12 7L8 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
