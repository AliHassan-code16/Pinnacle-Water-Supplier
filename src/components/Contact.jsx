import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import './Contact.css';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const whatsappIcon = (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <path d="M11 1.5C5.75 1.5 1.5 5.75 1.5 11C1.5 12.8 2.05 14.45 2.99 15.85L1.5 20.5L6.28 19.05C7.62 19.87 9.25 20.5 11 20.5C16.25 20.5 20.5 16.25 20.5 11C20.5 5.75 16.25 1.5 11 1.5Z" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M7.5 8.5C7.5 8.5 8 7 8.5 7C9 7 9.5 8 9.5 8C9.5 8 10 8.5 10.5 9C11 9.5 11.5 10 11.5 10C11.5 10 12.5 10.5 12.5 11C12.5 11.5 11 12 11 12C11 12 9 12.5 7.5 10.5C6 8.5 7.5 8.5 7.5 8.5Z" fill="currentColor"/>
  </svg>
);

const contactInfo = [
  {
    icon: whatsappIcon,
    label: 'WhatsApp / Phone',
    value: '0346-8556135',
    href: 'https://wa.me/923468556135',
    isWhatsApp: true,
  },
  {
    icon: whatsappIcon,
    label: 'WhatsApp / Phone',
    value: '0325-2850989',
    href: 'https://wa.me/923252850989',
    isWhatsApp: true,
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M11 2C7.1 2 4 5.1 4 9C4 14.2 11 20 11 20C11 20 18 14.2 18 9C18 5.1 14.9 2 11 2Z" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="11" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
    label: 'Address',
    value: 'Islamabad, Pakistan',
    href: 'https://maps.google.com/?q=Islamabad+Pakistan',
    isWhatsApp: false,
  },
];

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [formState, setFormState] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormState({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <section id="contact" className="section contact" ref={ref}>
      <div className="container">
        <motion.div
          className="contact__header text-center"
          variants={container}
          initial="hidden"
          animate={isInView ? 'show' : 'hidden'}
        >
          <motion.span className="section-label" variants={fadeUp}>Contact Us</motion.span>
          <motion.h2 className="section-title" variants={fadeUp}>
            Let's Connect —{' '}
            <span className="text-gradient">Your Pure Water Journey Starts Here</span>
          </motion.h2>
          <motion.p className="section-subtitle mx-auto" variants={fadeUp}>
            Ready to experience the Pinnacle difference? Reach out and we'll get back to you within hours.
          </motion.p>
        </motion.div>

        <motion.div
          className="contact__grid"
          variants={container}
          initial="hidden"
          animate={isInView ? 'show' : 'hidden'}
        >
          {/* Contact Info */}
          <motion.div className="contact__info" variants={fadeUp}>
            <h3 className="contact__info-title">Get in Touch</h3>
            <p className="contact__info-desc">
              Have questions or ready to order? We're just a message away. 
              Our team responds within 2 hours during business hours.
            </p>

            <div className="contact__info-list">
              {contactInfo.map((item, index) => (
                <a
                  key={`${item.label}-${index}`}
                  href={item.href}
                  className={`contact__info-item ${item.isWhatsApp ? 'contact__info-item--whatsapp' : ''}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className={`contact__info-icon ${item.isWhatsApp ? 'contact__info-icon--whatsapp' : ''}`}>{item.icon}</div>
                  <div>
                    <div className="contact__info-label">{item.label}</div>
                    <div className="contact__info-value">{item.value}</div>
                  </div>
                  {item.isWhatsApp && (
                    <span className="contact__whatsapp-badge">Chat on WhatsApp</span>
                  )}
                </a>
              ))}
            </div>

            <div className="contact__hours">
              <h4>Business Hours</h4>
              <p>Monday – Saturday: 8:00 AM – 10:00 PM</p>
              <p>Sunday: 9:00 AM – 6:00 PM</p>
              <p className="contact__hours-note">Emergency deliveries available 24/7</p>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            className="contact__form glass-card"
            onSubmit={handleSubmit}
            variants={fadeUp}
          >
            {submitted && (
              <div className="contact__success">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M4 10L8 14L16 6" stroke="var(--color-accent-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Message sent! We'll get back to you shortly.
              </div>
            )}

            <div className="contact__form-group">
              <label htmlFor="contact-name">Full Name</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                value={formState.name}
                onChange={handleChange}
                placeholder="Your full name"
                required
              />
            </div>

            <div className="contact__form-row">
              <div className="contact__form-group">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formState.email}
                  onChange={handleChange}
                  placeholder="you@email.com"
                  required
                />
              </div>
              <div className="contact__form-group">
                <label htmlFor="contact-phone">Phone</label>
                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  value={formState.phone}
                  onChange={handleChange}
                  placeholder="+92 3XX XXXXXXX"
                />
              </div>
            </div>

            <div className="contact__form-group">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                value={formState.message}
                onChange={handleChange}
                placeholder="Tell us about your water needs..."
                rows="5"
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary contact__submit">
              Send Message
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 14L14 8L2 2V6.5L10 8L2 9.5V14Z" fill="currentColor"/>
              </svg>
            </button>
          </motion.form>
        </motion.div>
      </div>
    </section>
  );
}
