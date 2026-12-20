import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const LOCATIONS = ['All Locations', 'Wardha', 'Yavatmal', 'Nagpur', 'Amravati'];

const GEOTAGGED_PROJECTS = [
  {
    src: '/images/geotagged/wardha-rooftop.webp',
    alt: 'Geo-tagged rooftop solar installation in Wardha, Maharashtra',
    title: 'Rooftop Solar Structure',
    location: 'Wardha, Maharashtra',
    city: 'Wardha',
  },
  {
    src: '/images/geotagged/nalwadi-inverter.webp',
    alt: 'Geo-tagged solar inverter installation in Nalwadi, Wardha, Maharashtra',
    title: 'Grid-Tie Solar Inverter',
    location: 'Nalwadi, Wardha',
    city: 'Wardha',
  },
  {
    src: '/images/geotagged/borgaon-rooftop.webp',
    alt: 'Geo-tagged elevated rooftop solar installation in Borgaon, Wardha',
    title: 'Elevated Rooftop Array',
    location: 'Borgaon, Wardha',
    city: 'Wardha',
  },
  {
    src: '/images/geotagged/masala-rooftop.webp',
    alt: 'Geo-tagged residential solar installation in Masala, Nalwadi, Wardha',
    title: 'Residential Solar System',
    location: 'Masala, Nalwadi, Wardha',
    city: 'Wardha',
  },
  {
    src: '/images/geotagged/alodi-rooftop.webp',
    alt: 'Geo-tagged rooftop solar installation in Alodi, Wardha, Maharashtra',
    title: 'Completed Rooftop Plant',
    location: 'Alodi, Wardha',
    city: 'Wardha',
  },
  {
    src: '/images/geotagged/pipri-rooftop.webp',
    alt: 'Geo-tagged rooftop solar installation in Pipri, Wardha, Maharashtra',
    title: 'Terrace Solar Installation',
    location: 'Pipri, Wardha',
    city: 'Wardha',
  },
  {
    src: '/images/geotagged/sindi-meghe-inverter.webp',
    alt: 'Geo-tagged solar inverter installation in Sindi Meghe, Wardha',
    title: 'Inverter & Protection Setup',
    location: 'Sindi Meghe, Wardha',
    city: 'Wardha',
  },
  {
    src: '/images/geotagged/mhasala-rooftop.webp',
    alt: 'Geo-tagged residential rooftop solar installation in Mhasala, Wardha',
    title: 'Rooftop Solar Array',
    location: 'Mhasala, Nalwadi, Wardha',
    city: 'Wardha',
  },
];

function ProjectGallery() {
  const [selectedCity, setSelectedCity] = useState('All Locations');
  const [galleryRef, galleryVisible] = useReveal();

  const filteredProjects =
    selectedCity === 'All Locations'
      ? GEOTAGGED_PROJECTS
      : GEOTAGGED_PROJECTS.filter((item) => item.city === selectedCity);

  return (
    <section className="gallery-section" ref={galleryRef}>
      <div
        className={`container reveal-block ${galleryVisible ? 'is-visible' : ''}`}
      >
        <div className="section-header-center">
          <h2 className="section-heading-md">
            Our Recent <span className="text-orange">Installations</span>
          </h2>
          <p className="section-subtitle">
            Geo-tagged solar installation photographs from completed projects.
          </p>

          <div
            className="gallery-filter-bar"
            role="tablist"
            aria-label="Filter installations by location"
          >
            {LOCATIONS.map((city) => (
              <button
                key={city}
                type="button"
                role="tab"
                aria-selected={selectedCity === city}
                className={`gallery-filter-btn ${
                  selectedCity === city ? 'active' : ''
                }`}
                onClick={() => setSelectedCity(city)}
              >
                {city}
              </button>
            ))}
          </div>
        </div>

        {filteredProjects.length > 0 ? (
          <div className="gallery-grid">
            {filteredProjects.map((photo) => (
              <figure key={photo.src} className="gallery-card">
                <div className="gallery-image-wrap gallery-image-geotagged">
                  <img src={photo.src} alt={photo.alt} loading="lazy" />
                </div>
                <figcaption className="gallery-caption">
                  <span className="gallery-caption-title">{photo.title}</span>
                  <span className="gallery-location-tag">
                    <MapPin size={13} aria-hidden="true" />
                    {photo.location}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="gallery-empty-state">
            Geo-tagged installation photographs for <strong>{selectedCity}</strong>{' '}
            will be added here once uploaded by VD Solar.
          </div>
        )}
      </div>
    </section>
  );
}

export default ProjectGallery;
