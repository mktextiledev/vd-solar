import { CheckCircle2 } from 'lucide-react';
import Button from './Button';

function ServiceCard({
  title,
  image,
  imageAlt,
  description,
  features,
  buttonText = 'Enquire Now',
  buttonTo = '/contact',
}) {
  return (
    <article className="service-card">
      <div className="service-card-image">
        <img src={image} alt={imageAlt} loading="lazy" />
      </div>
      <div className="service-card-body">
        <h3 className="service-card-title">{title}</h3>
        {description && <p className="service-card-desc">{description}</p>}
        <ul className="service-features">
          {features.map((feature) => (
            <li key={feature}>
              <CheckCircle2 size={16} />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        <Button to={buttonTo} variant="navy" fullWidth>
          {buttonText}
        </Button>
      </div>
    </article>
  );
}

export default ServiceCard;
