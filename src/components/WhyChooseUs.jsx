import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './WhyChooseUs.css';

const features = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 3L14 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M14 21L14 25" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M3 14H7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M21 14H25" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="14" cy="14" r="6" stroke="currentColor" strokeWidth="2"/>
        <circle cx="14" cy="14" r="2" fill="currentColor"/>
      </svg>
    ),
    title: 'Lab-Tested Purity',
    description: 'Every batch undergoes rigorous multi-stage filtration and independent lab testing to exceed WHO standards.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 4L14 14L20 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="14" cy="14" r="11" stroke="currentColor" strokeWidth="2"/>
      </svg>
    ),
    title: 'Lightning-Fast Delivery',
    description: 'Same-day delivery across the city. Our optimized fleet ensures your water arrives fresh and on time, every time.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 25C14 25 4 18 4 11C4 7 7 4 11 4C12.8 4 14 5 14 5C14 5 15.2 4 17 4C21 4 24 7 24 11C24 18 14 25 14 25Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
        <path d="M10 14L13 17L18 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Eco-Friendly Packaging',
    description: 'Recyclable BPA-free bottles and sustainable packaging. We care about your health and the planet equally.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 4L17.1 10.3L24 11.3L19 16.2L20.2 23.1L14 19.8L7.8 23.1L9 16.2L4 11.3L10.9 10.3L14 4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Affordable Plans',
    description: 'Premium quality doesn\'t mean premium prices. Choose from flexible plans that fit any budget without compromise.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M4 20L14 24L24 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M4 14L14 18L24 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M4 8L14 12L24 8L14 4L4 8Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Custom Solutions',
    description: 'Every customer is unique. We design water supply plans tailored to your consumption, schedule, and preferences.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M5 21C5 21 7 17 14 17C21 17 23 21 23 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="14" cy="10" r="5" stroke="currentColor" strokeWidth="2"/>
        <path d="M21 7L24 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M24 4H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M24 4V7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: '24/7 Support',
    description: 'Day or night, our dedicated support team is just a call away. Questions, concerns, or urgent orders — we\'re here.',
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function WhyChooseUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="why-us" className="section why-us" ref={ref}>
      <div className="container">
        <motion.div
          className="why-us__header text-center"
          variants={container}
          initial="hidden"
          animate={isInView ? 'show' : 'hidden'}
        >
          <motion.span className="section-label" variants={fadeUp}>Why Choose Us</motion.span>
          <motion.h2 className="section-title" variants={fadeUp}>
            Why Thousands Trust{' '}
            <span className="text-gradient">Pinnacle Water Supplier</span>
          </motion.h2>
          <motion.p className="section-subtitle mx-auto" variants={fadeUp}>
            We go beyond just delivering water — we deliver peace of mind with every drop.
          </motion.p>
        </motion.div>

        <motion.div
          className="why-us__grid"
          variants={container}
          initial="hidden"
          animate={isInView ? 'show' : 'hidden'}
        >
          {features.map((feature) => (
            <motion.div key={feature.title} className="why-us__card" variants={fadeUp}>
              <div className="why-us__icon">{feature.icon}</div>
              <div className="why-us__content">
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Decorative gradient orb */}
      <div className="why-us__orb"></div>
    </section>
  );
}
