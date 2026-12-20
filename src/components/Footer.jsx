import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/siteConfig';
import '../assets/styles/footer.css';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid footer-grid-5">
          <div className="footer-col-brand">
            <Link to="/" className="footer-brand-badge" aria-label="VD SOLAR Home">
              <img
                src="/images/vd-solar-logo.png"
                alt="VD SOLAR – Energy That Never Ends"
                className="footer-logo-img"
              />
            </Link>
            <p className="footer-brand-desc">
              Reliable solar energy solutions for homes, businesses and farms.
            </p>
            <p className="footer-brand-tagline">{SITE_CONFIG.tagline}.</p>

            <div className="footer-social" aria-label="Social media links">
              <a
                href={SITE_CONFIG.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn footer-social-instagram"
                aria-label="VD Solar on Instagram"
                title="Follow on Instagram"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>

              <a
                href={SITE_CONFIG.social.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn footer-social-whatsapp"
                aria-label="VD Solar on WhatsApp"
                title="Chat on WhatsApp"
              >
                <svg viewBox="0 0 32 32" width="18" height="18" fill="currentColor" aria-hidden="true">
                  <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16.004c0 2.353.614 4.651 1.78 6.674L2.667 29.333l6.815-1.787a13.28 13.28 0 0 0 6.522 1.71c7.364 0 13.337-5.973 13.337-13.337 0-7.363-5.973-13.252-13.337-13.252zm7.767 18.81c-.324.912-1.904 1.744-2.62 1.855-.672.104-1.522.148-2.456-.15-.568-.18-1.298-.421-2.23-.824-3.924-1.696-6.486-5.647-6.682-5.908-.195-.261-1.595-2.123-1.595-4.05s1.008-2.874 1.366-3.266c.358-.391.782-.489 1.043-.489.261 0 .522.003.75.014.241.012.564-.092.882.674.324.782 1.108 2.708 1.205 2.903.098.196.163.424.033.685-.13.261-.196.424-.391.652-.196.228-.412.51-.587.685-.196.196-.4.408-.172.8.228.391 1.015 1.675 2.18 2.713 1.498 1.335 2.761 1.749 3.152 1.945.391.196.62.163.848-.098.228-.261.978-1.141 1.239-1.533.261-.391.522-.326.88-.196.359.13 2.283 1.076 2.674 1.272.391.196.652.293.75.456.097.163.097.946-.227 1.858z" />
                </svg>
              </a>

              {SITE_CONFIG.social.youtubeUrl && (
                <a
                  href={SITE_CONFIG.social.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-btn footer-social-youtube"
                  aria-label="VD Solar on YouTube"
                  title="VD Solar YouTube"
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
              )}
            </div>
          </div>

          <div className="footer-col">
            <h3 className="footer-col-title">Quick Links</h3>
            <ul className="footer-links-list">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/services">Services</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-col-title">Services</h3>
            <ul className="footer-links-list">
              <li>
                <Link to="/services">Residential Solar</Link>
              </li>
              <li>
                <Link to="/services">Commercial Solar</Link>
              </li>
              <li>
                <Link to="/services">Agricultural Solar</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-col-title">Contact</h3>
            <ul className="footer-contact-list">
              <li className="footer-contact-item">
                <Phone size={16} strokeWidth={1.9} aria-hidden="true" />
                <a href={`tel:${SITE_CONFIG.primaryPhone}`}>
                  {SITE_CONFIG.primaryPhone}
                </a>
              </li>
              <li className="footer-contact-item">
                <MessageCircle size={16} strokeWidth={1.9} aria-hidden="true" />
                <a
                  href={SITE_CONFIG.social.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp: {SITE_CONFIG.whatsappPhone}
                </a>
              </li>
              <li className="footer-contact-item">
                <Mail size={16} strokeWidth={1.9} aria-hidden="true" />
                <a href={`mailto:${SITE_CONFIG.email}`}>
                  {SITE_CONFIG.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-col-title">Address &amp; Areas</h3>
            <div className="footer-location-item">
              <MapPin size={16} strokeWidth={1.9} aria-hidden="true" />
              <div>
                <span>{SITE_CONFIG.addressSingleLine}</span>
                <span className="footer-location-sub">
                  {SITE_CONFIG.serviceAreasBanner}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 VD Solar. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
