import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import './About.css';

function AnimatedCounter({ target, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, target, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

const stats = [
  { value: 10000, suffix: '+', label: 'Happy Customers', icon: '👥' },
  { value: 99.9, suffix: '%', label: 'Water Purity', icon: '💧' },
  { value: 500, suffix: '+', label: 'Daily Deliveries', icon: '🚛' },
  { value: 15, suffix: '+', label: 'Years Experience', icon: '⭐' },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="section about" ref={ref}>
      <div className="container">
        <motion.div
          className="about__header text-center"
          variants={container}
          initial="hidden"
          animate={isInView ? 'show' : 'hidden'}
        >
          <motion.span className="section-label" variants={fadeUp}>About Us</motion.span>
          <motion.h2 className="section-title" variants={fadeUp}>
            We Don't Just Deliver Water —{' '}
            <span className="text-gradient">We Deliver Trust</span>
          </motion.h2>
          <motion.p className="section-subtitle mx-auto" variants={fadeUp}>
            For over a decade, Pinnacle Water Supplier has been the gold standard in drinking water supply.
            Our commitment to purity, reliability, and customer satisfaction sets us apart.
          </motion.p>
        </motion.div>

        <motion.div
          className="about__grid"
          variants={container}
          initial="hidden"
          animate={isInView ? 'show' : 'hidden'}
        >
          <motion.div className="about__card glass-card" variants={fadeUp}>
            <div className="about__card-icon">🎯</div>
            <h3>Our Mission</h3>
            <p>
              To provide every household and business with access to the purest, safest drinking water — 
              delivered with speed, care, and an unwavering commitment to quality.
            </p>
          </motion.div>

          <motion.div className="about__card glass-card" variants={fadeUp}>
            <div className="about__card-icon">🔭</div>
            <h3>Our Vision</h3>
            <p>
              To become the most trusted name in water supply, pioneering sustainable practices 
              and setting new benchmarks for purity and service excellence.
            </p>
          </motion.div>

          <motion.div className="about__card glass-card" variants={fadeUp}>
            <div className="about__card-icon">💎</div>
            <h3>Our Values</h3>
            <p>
              Transparency in every drop. We believe in lab-verified purity, eco-conscious packaging, 
              and building genuine relationships with every customer we serve.
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          className="about__stats"
          variants={container}
          initial="hidden"
          animate={isInView ? 'show' : 'hidden'}
        >
          {stats.map((stat) => (
            <motion.div key={stat.label} className="about__stat" variants={fadeUp}>
              <span className="about__stat-icon">{stat.icon}</span>
              <span className="about__stat-value">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </span>
              <span className="about__stat-label">{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
