import {
  ArrowRight,
  Award,
  Compass,
  Handshake,
  Headset,
  ShieldCheck,
  Smile,
  Target,
} from 'lucide-react';
import Button from '../components/Button';
import { useReveal } from '../hooks/useReveal';

const VALUES = [
  {
    icon: Award,
    title: 'Quality Products',
    description:
      'We focus on reliable solar panels, inverters and mounting structures built for long-term performance.',
  },
  {
    icon: Handshake,
    title: 'Transparent Guidance',
    description:
      'We provide honest sizing advice, clear pricing details and straightforward guidance at every step.',
  },
  {
    icon: ShieldCheck,
    title: 'Professional Installation',
    description:
      'Safe, neat and well-engineered rooftop installations carried out by experienced technicians.',
  },
  {
    icon: Smile,
    title: 'Customer Satisfaction',
    description:
      'Tailored solar solutions designed around each home, business or farm requirement.',
  },
  {
    icon: Headset,
    title: 'Reliable After-Sales Support',
    description:
      'Dependable assistance and guidance after installation to keep your solar system running smoothly.',
  },
];

function About() {
  const [mvRef, mvVisible] = useReveal();
  const [valuesRef, valuesVisible] = useReveal();

  return (
    <>
      <section className="about-hero">
        <div className="container about-hero-grid">
          <div className="anim-fade-up">
            <h1 className="section-heading">
              A Brighter Future Starts with{' '}
              <span className="text-orange">VD Solar</span>
            </h1>
            <p className="about-description">
              VD Solar Power Services is a solar installation provider serving
              Wardha and nearby areas. We help homes, businesses and farms switch
              to clean, reliable and cost-effective solar energy.
            </p>
            <Button to="/contact" variant="navy">
              Get In Touch <ArrowRight size={15} />
            </Button>
          </div>

          <div className="about-image-wrap anim-fade-in anim-delay-1">
            <img
              src="/images/projects/about-installation-real.webp"
              alt="Completed rooftop solar panel array installed by VD Solar"
            />
          </div>
        </div>
      </section>

      <section
        className="mission-vision-section"
        aria-label="Mission and Vision"
        ref={mvRef}
      >
        <div
          className={`container mv-grid reveal-block ${mvVisible ? 'is-visible' : ''}`}
        >
          <div className="mv-card mv-card-mission">
            <div className="mv-header">
              <span className="mv-icon-badge mv-icon-warm">
                <Target size={18} />
              </span>
              <h2 className="mv-title">Our Mission</h2>
            </div>
            <p className="mv-text">
              To make solar energy simple, accessible and practical for every
              home, business and farm in our region.
            </p>
          </div>

          <div className="mv-card mv-card-vision">
            <div className="mv-header">
              <span className="mv-icon-badge mv-icon-navy">
                <Compass size={18} />
              </span>
              <h2 className="mv-title">Our Vision</h2>
            </div>
            <p className="mv-text">
              To build a cleaner and more sustainable Wardha by promoting the
              adoption of solar energy.
            </p>
          </div>
        </div>
      </section>

      <section className="values-section" ref={valuesRef}>
        <div
          className={`container reveal-block ${valuesVisible ? 'is-visible' : ''}`}
        >
          <div className="section-header-center">
            <h2 className="section-heading-md">
              Our <span className="text-orange">Values</span>
            </h2>
            <p className="section-subtitle">
              The principles that guide every solar installation we deliver.
            </p>
          </div>

          <div className="values-grid values-grid-5">
            {VALUES.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="value-card">
                  <span className="value-card-icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={1.8} />
                  </span>
                  <h3 className="value-card-title">{item.title}</h3>
                  <p className="value-card-desc">{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
