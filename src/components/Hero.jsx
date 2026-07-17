import { motion } from 'framer-motion';
import './Hero.css';

const bubbles = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  size: Math.random() * 20 + 5,
  left: Math.random() * 100,
  delay: Math.random() * 8,
  duration: Math.random() * 10 + 8,
}));

const droplets = [
  { top: '15%', left: '10%', size: 60, delay: 0 },
  { top: '25%', right: '8%', size: 45, delay: 1.5 },
  { top: '60%', left: '5%', size: 35, delay: 3 },
  { top: '70%', right: '12%', size: 50, delay: 0.8 },
  { top: '40%', right: '5%', size: 30, delay: 2.2 },
];

export default function Hero() {
  return (
    <section className="hero">
      {/* Animated background elements */}
      <div className="hero__bg">
        <div className="hero__gradient-orb hero__gradient-orb--1"></div>
        <div className="hero__gradient-orb hero__gradient-orb--2"></div>
        <div className="hero__gradient-orb hero__gradient-orb--3"></div>

        {/* Floating bubbles */}
        {bubbles.map((b) => (
          <div
            key={b.id}
            className="hero__bubble"
            style={{
              width: b.size,
              height: b.size,
              left: `${b.left}%`,
              animationDelay: `${b.delay}s`,
              animationDuration: `${b.duration}s`,
            }}
          />
        ))}

        {/* Floating droplets */}
        {droplets.map((d, i) => (
          <motion.div
            key={i}
            className="hero__droplet"
            style={{ top: d.top, left: d.left, right: d.right }}
            animate={{
              y: [0, -20, 10, -15, 0],
              rotate: [0, 5, -3, 4, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              delay: d.delay,
              ease: 'easeInOut',
            }}
          >
            <svg width={d.size} height={d.size} viewBox="0 0 40 40" fill="none">
              <path
                d="M20 4C20 4 8 16 8 24C8 30.6 13.4 36 20 36C26.6 36 32 30.6 32 24C32 16 20 4 20 4Z"
                fill="rgba(0, 212, 255, 0.08)"
                stroke="rgba(0, 212, 255, 0.2)"
                strokeWidth="1"
              />
            </svg>
          </motion.div>
        ))}
      </div>

      {/* Content */}
      <div className="hero__content container">
        <motion.div
          className="hero__badge"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="hero__badge-dot"></span>
          Premium Water Supply Service
        </motion.div>

        <motion.h1
          className="hero__title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Pure Water.
          <br />
          <span className="text-gradient">Pure Life.</span>
          <br />
          Delivered.
        </motion.h1>

        <motion.p
          className="hero__subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          Premium drinking water supply — from source to your doorstep.
          <br />
          Trusted by thousands of homes & businesses.
        </motion.p>

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
        >
          <a href="https://wa.me/923468556135?text=Hi%2C%20I%20would%20like%20to%20place%20an%20order" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Order Now
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a href="#about" className="btn btn-secondary">
            Learn More
          </a>
        </motion.div>

        <motion.div
          className="hero__stats"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
        >
          <div className="hero__stat">
            <span className="hero__stat-value">10K+</span>
            <span className="hero__stat-label">Happy Customers</span>
          </div>
          <div className="hero__stat-divider"></div>
          <div className="hero__stat">
            <span className="hero__stat-value">99.9%</span>
            <span className="hero__stat-label">Water Purity</span>
          </div>
          <div className="hero__stat-divider"></div>
          <div className="hero__stat">
            <span className="hero__stat-value">24/7</span>
            <span className="hero__stat-label">Fast Delivery</span>
          </div>
        </motion.div>
      </div>

      {/* Bottom wave */}
      <div className="hero__wave">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path
            d="M0,60 C360,120 720,0 1080,60 C1260,90 1380,80 1440,60 L1440,120 L0,120 Z"
            fill="var(--color-bg-primary)"
          />
        </svg>
      </div>
    </section>
  );
}
