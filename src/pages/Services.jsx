import { Fragment } from 'react';
import {
  BadgeCheck,
  ChevronRight,
  HardHat,
  Headset,
  MessageSquareText,
  SearchCheck,
} from 'lucide-react';
import ServiceCard from '../components/ServiceCard';
import { useReveal } from '../hooks/useReveal';

const SERVICES = [
  {
    title: 'Residential Solar',
    image: '/images/projects/residential-rooftop-real.webp',
    imageAlt: 'Real residential rooftop solar installation by VD Solar',
    description: 'Clean and cost-effective solar solutions for your home.',
    features: [
      'Reduce monthly electricity bills.',
      'Use clean and renewable energy.',
      'Suitable for different home sizes.',
    ],
  },
  {
    title: 'Commercial Solar',
    image: '/images/service-commercial.webp',
    imageAlt: 'Commercial building with rooftop solar power array',
    description: 'Reliable solar systems for offices, shops and businesses.',
    features: [
      'Lower long-term power costs.',
      'Support your sustainability goals.',
      'Scalable as per your energy needs.',
    ],
  },
  {
    title: 'Agricultural Solar',
    image: '/images/service-agricultural.webp',
    imageAlt: 'Solar-powered agricultural water pumping installation on a farm',
    description: 'Solar solutions for farms to run pumps and other equipment.',
    features: [
      'Cost-effective water pumping.',
      'Reduce dependence on grid power.',
      'Ideal for agricultural and rural needs.',
    ],
  },
];

const PROCESS_STEPS = [
  {
    icon: MessageSquareText,
    title: 'Consultation',
    desc: 'Understand your requirements.',
  },
  {
    icon: SearchCheck,
    title: 'Site Assessment',
    desc: 'Check site and energy needs.',
  },
  {
    icon: HardHat,
    title: 'System Installation',
    desc: 'Professional and safe installation.',
  },
  {
    icon: Headset,
    title: 'Support',
    desc: 'Ongoing assistance after installation.',
  },
];

function Services() {
  const [processRef, processVisible] = useReveal();

  return (
    <>
      <section className="services-section">
        <div className="container">
          <div className="services-header anim-fade-up">
            <h1 className="section-heading">
              Solar Solutions{' '}
              <span className="text-orange">for Every Need</span>
            </h1>
            <p className="services-subtitle">
              Customised solar systems for homes, businesses and farms in
              Wardha.
            </p>
          </div>

          <div className="services-grid anim-fade-up anim-delay-1">
            {SERVICES.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>

      <section className="process-section" ref={processRef}>
        <div
          className={`container reveal-block ${processVisible ? 'is-visible' : ''}`}
        >
          <div className="process-bar">
            <h2 className="process-heading-inline">
              Our Simple{' '}
              <br />
              Process
            </h2>

            <div className="process-steps-row">
              {PROCESS_STEPS.map((step, index) => {
                const Icon = step.icon;
                return (
                  <Fragment key={step.title}>
                    <div className="process-step">
                      <span className="process-icon" aria-hidden="true">
                        <Icon size={18} />
                      </span>
                      <div>
                        <h3 className="process-title">{step.title}</h3>
                        <p className="process-desc">{step.desc}</p>
                      </div>
                    </div>
                    {index < PROCESS_STEPS.length - 1 && (
                      <ChevronRight
                        size={18}
                        className="process-arrow"
                        aria-hidden="true"
                      />
                    )}
                  </Fragment>
                );
              })}
            </div>
          </div>

          <div className="subsidy-banner">
            <BadgeCheck size={18} />
            <span>
              <strong>Subsidy guidance available</strong> – We provide
              assistance with the government solar subsidy process for eligible
              customers.
            </span>
          </div>
        </div>
      </section>
    </>
  );
}

export default Services;
