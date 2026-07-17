import './Footer.css';
import logoImg from '../assets/Logo.jpeg';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

const services = [
  'Home Delivery',
  'Commercial Supply',
  'Bulk Orders',
  'Quality Reports',
  'Custom Plans',
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          {/* Brand */}
          <div className="footer__brand">
            <a href="#home" className="footer__logo">
              <img src={logoImg} alt="Pinnacle Water Supplier Logo" className="footer__logo-img" />
              <span>Pinnacle <span className="text-gradient">Water Supplier</span></span>
            </a>
            <p className="footer__tagline">Elevating Every Drop</p>
            <p className="footer__description">
              Premium drinking water supply trusted by 10,000+ homes and businesses. 
              Pure water, pure life — delivered.
            </p>

            <div className="footer__socials">
              <a href="#" className="footer__social" aria-label="Facebook">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M10 17V9.5H12.5L13 6.5H10V5C10 4.2 10.2 3.5 11.3 3.5H13V1C13 1 11.8 1 10.5 1C8.1 1 7 2.6 7 5V6.5H4.5V9.5H7V17H10Z" fill="currentColor"/>
                </svg>
              </a>
              <a href="#" className="footer__social" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <rect x="2" y="2" width="14" height="14" rx="4" stroke="currentColor" strokeWidth="1.5"/>
                  <circle cx="9" cy="9" r="3.5" stroke="currentColor" strokeWidth="1.5"/>
                  <circle cx="13.5" cy="4.5" r="1" fill="currentColor"/>
                </svg>
              </a>
              <a href="#" className="footer__social" aria-label="Twitter">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M1.5 14.5C3 15.5 5 16 7 15.5C12 14 15 9.5 14 4.5C14.5 4 15.5 3 16 2.5C15 3 14 3.2 13 3C12 2 10.5 1.5 9 2.5C7.5 3.5 7.5 5.5 8 7C5.5 7 3.5 6 2 4C1 5.5 1.5 8 3 9.5C2.5 9.5 1.5 9 1 8.5C1 10.5 2.5 12.5 5 13C4 13.5 3 13.5 2 13C2.5 14.5 4 15.5 6 15.5C4.5 16.5 2.5 17 1.5 14.5Z" fill="currentColor"/>
                </svg>
              </a>
              <a href="https://wa.me/923468556135" target="_blank" rel="noopener noreferrer" className="footer__social" aria-label="WhatsApp">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M9 1.5C4.9 1.5 1.5 4.9 1.5 9C1.5 10.5 2 11.9 2.8 13L1.5 16.5L5.1 15.2C6.2 15.8 7.6 16.5 9 16.5C13.1 16.5 16.5 13.1 16.5 9C16.5 4.9 13.1 1.5 9 1.5Z" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M6.5 7.5C6.5 7.5 7 6 7.5 6C8 6 8.5 7 8.5 7C8.5 7 9 7.5 9.5 8C10 8.5 10.5 9 10.5 9C10.5 9 11.5 9.5 11.5 10C11.5 10.5 10 11 10 11C10 11 8 11.5 6.5 9.5C5 7.5 6.5 7.5 6.5 7.5Z" fill="currentColor"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer__col">
            <h4 className="footer__col-title">Quick Links</h4>
            <ul className="footer__links">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="footer__col">
            <h4 className="footer__col-title">Services</h4>
            <ul className="footer__links">
              {services.map((service) => (
                <li key={service}>
                  <a href="#services">{service}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer__col">
            <h4 className="footer__col-title">Stay Updated</h4>
            <p className="footer__newsletter-desc">
              Subscribe for tips on water health, exclusive offers, and company updates.
            </p>
            <form className="footer__newsletter" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                aria-label="Email for newsletter"
              />
              <button type="submit" className="btn btn-primary btn-sm">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {currentYear} Pinnacle Water Supplier. All rights reserved.</p>
          <div className="footer__bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
