import { useState } from 'react';
import { Globe, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import Button from '../components/Button';
import ContactForm from '../components/ContactForm';
import QuotationResult from '../components/QuotationResult';
import { SITE_CONFIG } from '../config/siteConfig';

function Contact() {
  const [quotation, setQuotation] = useState(null);

  return (
    <section className="contact-section">
      <div className="container">
        <div className="contact-grid">
          <div className="anim-fade-up">
            <h1 className="section-heading">
              Let&apos;s Make Your Property{' '}
              <span className="text-orange">Solar-Powered</span>
            </h1>
            <p className="contact-description">
              Get in touch with VD Solar Power Services for a free consultation
              and the right solar solution for your home, business or farm.
            </p>
            <p className="contact-service-areas">
              {SITE_CONFIG.serviceAreasBanner}
            </p>

            <div className="contact-details-and-map">
              <div className="contact-info-list">
                <div className="contact-info-row">
                  <span className="contact-info-icon" aria-hidden="true">
                    <Phone size={16} />
                  </span>
                  <div>
                    <span className="contact-info-label">Contact Number</span>
                    <div className="contact-info-links">
                      <a href={`tel:${SITE_CONFIG.primaryPhone}`}>
                        {SITE_CONFIG.primaryPhone}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="contact-info-row">
                  <span className="contact-info-icon" aria-hidden="true">
                    <MessageCircle size={16} />
                  </span>
                  <div>
                    <span className="contact-info-label">WhatsApp</span>
                    <div className="contact-info-links">
                      <a
                        href={SITE_CONFIG.social.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {SITE_CONFIG.whatsappDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="contact-info-row">
                  <span className="contact-info-icon" aria-hidden="true">
                    <Mail size={16} />
                  </span>
                  <div className="contact-info-text">
                    <span className="contact-info-label">Email</span>
                    <div className="contact-info-links contact-email-links">
                      <a href={`mailto:${SITE_CONFIG.email}`}>
                        {SITE_CONFIG.email}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="contact-info-row">
                  <span className="contact-info-icon" aria-hidden="true">
                    <Globe size={16} />
                  </span>
                  <div>
                    <span className="contact-info-label">Website</span>
                    <div className="contact-info-links">
                      <a
                        href={SITE_CONFIG.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {SITE_CONFIG.website}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="contact-info-row">
                  <span className="contact-info-icon" aria-hidden="true">
                    <MapPin size={16} />
                  </span>
                  <div>
                    <span className="contact-info-label">Business Address</span>
                    <span>{SITE_CONFIG.addressSingleLine}</span>
                  </div>
                </div>
              </div>

              <div
                className="wardha-map-box"
                aria-label="Wardha service area map illustration"
              >
                <svg
                  className="wardha-map-svg"
                  viewBox="0 0 220 185"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  role="img"
                  aria-label="Wardha district silhouette with location marker"
                >
                  <path
                    d="M52 48 L88 22 L124 28 L152 18 L184 44 L198 78 L182 108 L154 128 L128 148 L84 146 L54 134 L34 106 L28 76 Z"
                    fill="#BFE0FB"
                    stroke="#9AC6EE"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M110 46 C103 46 98 51 98 58 C98 67 110 79 110 79 C110 79 122 67 122 58 C122 51 117 46 110 46 Z"
                    fill="#F39216"
                  />
                  <circle cx="110" cy="58" r="4.5" fill="#FFFFFF" />
                  <text
                    x="110"
                    y="102"
                    textAnchor="middle"
                    fill="#103B7A"
                    fontSize="16"
                    fontWeight="700"
                    fontFamily="Poppins, sans-serif"
                  >
                    Wardha
                  </text>
                  <text
                    x="110"
                    y="168"
                    textAnchor="middle"
                    fill="#344054"
                    fontSize="10.5"
                    fontWeight="600"
                    fontFamily="Poppins, sans-serif"
                  >
                    Wardha | Yavatmal | Nagpur | Amravati
                  </text>
                </svg>
              </div>
            </div>

            <div className="contact-action-buttons">
              <Button href={`tel:${SITE_CONFIG.primaryPhone}`} variant="navy">
                <Phone size={16} />
                Call Now – {SITE_CONFIG.primaryPhone}
              </Button>
              <Button
                href={SITE_CONFIG.social.whatsappUrl}
                variant="whatsapp"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={16} />
                WhatsApp – {SITE_CONFIG.whatsappPhone}
              </Button>
            </div>
          </div>

          <div className="anim-fade-up anim-delay-1">
            <ContactForm onQuotationGenerated={setQuotation} />
          </div>
        </div>
      </div>

      <QuotationResult
        quotation={quotation}
        onClose={() => setQuotation(null)}
      />
    </section>
  );
}

export default Contact;
