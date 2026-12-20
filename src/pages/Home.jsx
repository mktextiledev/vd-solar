import { useState } from 'react';
import { ArrowRight, ExternalLink, MapPin, Quote } from 'lucide-react';
import Benefits from '../components/Benefits';
import Button from '../components/Button';
import ConsultationForm from '../components/ConsultationForm';
import ProjectGallery from '../components/ProjectGallery';
import QuotationResult from '../components/QuotationResult';
import ServiceCard from '../components/ServiceCard';
import { SITE_CONFIG } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';

const HOME_SERVICES = [
  {
    title: 'Residential Solar',
    image: '/images/projects/residential-rooftop-real.webp',
    imageAlt: 'Real residential rooftop solar installation by VD Solar',
    features: [
      'Affordable solar solutions for homes.',
      'Lower electricity bills.',
    ],
    buttonText: 'Explore Service',
    buttonTo: '/services',
  },
  {
    title: 'Commercial Solar',
    image: '/images/service-commercial.webp',
    imageAlt: 'Commercial building with rooftop solar panels',
    features: [
      'Solar solutions for offices and businesses.',
      'Long-term energy savings.',
    ],
    buttonText: 'Explore Service',
    buttonTo: '/services',
  },
  {
    title: 'Agricultural Solar',
    image: '/images/service-agricultural.webp',
    imageAlt: 'Agricultural solar water pumping installation',
    features: [
      'Solar-powered irrigation and water pumping.',
      'Reliable energy for farms.',
    ],
    buttonText: 'Explore Service',
    buttonTo: '/services',
  },
];

// Uses real geo-tagged installation photos with verified GPS locations; review copy is placeholder until client-approved reviews are supplied.
const CUSTOMER_EXPERIENCES = [
  {
    photo: '/images/geotagged/wardha-rooftop.webp',
    photoAlt: 'Geo-tagged rooftop solar installation in Wardha, Maharashtra',
    verifiedLocation: 'Wardha, Maharashtra',
    quote:
      'Sample placeholder text: VD Solar guided us cleanly from site assessment to rooftop solar installation.',
    label: 'Verified Project Location • Sample Review Placeholder',
  },
  {
    photo: '/images/geotagged/borgaon-rooftop.webp',
    photoAlt: 'Geo-tagged rooftop solar installation in Borgaon, Wardha',
    verifiedLocation: 'Borgaon, Wardha',
    quote:
      'Sample placeholder text: Neat mounting structure and clear guidance throughout the installation process.',
    label: 'Verified Project Location • Sample Review Placeholder',
  },
  {
    photo: '/images/geotagged/pipri-rooftop.webp',
    photoAlt: 'Geo-tagged rooftop solar installation in Pipri, Wardha',
    verifiedLocation: 'Pipri, Wardha',
    quote:
      'Sample placeholder text: Helpful support and professional solar installation for our property.',
    label: 'Verified Project Location • Sample Review Placeholder',
  },
];

function Home() {
  const [quotation, setQuotation] = useState(null);
  const [servicesRef, servicesVisible] = useReveal();
  const [testimonialsRef, testimonialsVisible] = useReveal();

  return (
    <>
      <section className="home-hero">
        <div className="container home-hero-grid">
          <div className="home-hero-copy">
            <h1 className="hero-heading anim-fade-in">
              Power Your Future
              <br />
              with <span className="text-orange">Solar Energy</span>
            </h1>
            <p className="hero-subtitle anim-fade-up anim-delay-1">
              Reliable Solar Solutions for Homes, Businesses &amp; Farms in
              Wardha.
            </p>
            <div className="hero-actions anim-fade-up anim-delay-2">
              <Button to="/contact" variant="primary">
                Get a Free Consultation <ArrowRight size={15} />
              </Button>
              <Button to="/services" variant="outline-navy">
                Explore Services
              </Button>
            </div>
          </div>

          <div className="home-hero-mobile-visual" aria-hidden="true">
            <img
              src="/images/home-solar-house.webp"
              alt=""
              className="home-hero-mobile-img"
            />
          </div>

          <div className="home-hero-form anim-fade-up anim-delay-1">
            <ConsultationForm onQuotationGenerated={setQuotation} />
          </div>
        </div>
      </section>

      <Benefits />

      <section className="home-services-section" ref={servicesRef}>
        <div
          className={`container reveal-block ${servicesVisible ? 'is-visible' : ''}`}
        >
          <div className="section-header-center">
            <h2 className="section-heading-md">
              Our <span className="text-orange">Solar Solutions</span>
            </h2>
            <p className="section-subtitle">
              Reliable Solar Solutions for Every Need
            </p>
          </div>

          <div className="services-grid">
            {HOME_SERVICES.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>

      <ProjectGallery />

      <section className="testimonials-section" ref={testimonialsRef}>
        <div
          className={`container reveal-block ${testimonialsVisible ? 'is-visible' : ''}`}
        >
          <div className="section-header-center">
            <h2 className="section-heading-md">
              What Our <span className="text-orange">Customers Say</span>
            </h2>
            <p className="section-subtitle">
              Real geo-tagged solar installations and customer feedback.
            </p>
            <div className="rating-summary-bar">
              <span className="sample-badge">
                Verified Project Locations • Customer Reviews Pending Approval
              </span>
              {SITE_CONFIG.social.googleReviewUrl && (
                <a
                  href={SITE_CONFIG.social.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rate-google-link"
                >
                  Rate Us on Google <ExternalLink size={13} />
                </a>
              )}
            </div>
          </div>

          <div className="testimonials-grid">
            {CUSTOMER_EXPERIENCES.map((item) => (
              <article key={item.verifiedLocation} className="testimonial-card testimonial-photo-card">
                <div className="testimonial-photo-wrap">
                  <img
                    src={item.photo}
                    alt={item.photoAlt}
                    loading="lazy"
                  />
                </div>
                <div className="testimonial-photo-body">
                  <div className="testimonial-top">
                    <span className="testimonial-verified-loc">
                      <MapPin size={14} aria-hidden="true" />
                      {item.verifiedLocation}
                    </span>
                    <Quote
                      size={18}
                      strokeWidth={1.8}
                      className="testimonial-quote-icon"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="testimonial-text">&ldquo;{item.quote}&rdquo;</p>
                  <div className="testimonial-author">
                    <div className="testimonial-location">{item.label}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <QuotationResult
        quotation={quotation}
        onClose={() => setQuotation(null)}
      />
    </>
  );
}

export default Home;
