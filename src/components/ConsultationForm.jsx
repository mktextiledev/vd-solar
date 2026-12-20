import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  calculateSolarQuotation,
  validateSolarEnquiry,
} from '../utils/solarCalculator';
import Button from './Button';

const INITIAL_VALUES = {
  fullName: '',
  phone: '',
  units: '',
};

/**
 * Shared 3-field Solar Enquiry & Quotation Form.
 * Used on both the Home Hero and Contact page.
 */
function ConsultationForm({
  title = (
    <>
      Book a <span className="text-orange">FREE</span> Solar
      <br />
      Consultation
    </>
  ),
  submitLabel = 'Get Free Solar Quotation',
  cardClassName = 'consultation-card',
  titleClassName = 'consultation-title',
  onQuotationGenerated,
}) {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const { isValid, errors: nextErrors, cleaned } =
      validateSolarEnquiry(values);

    if (!isValid) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const quotation = calculateSolarQuotation(cleaned);
    if (onQuotationGenerated) {
      onQuotationGenerated(quotation);
    }
  };

  return (
    <div className={cardClassName}>
      <h2 className={titleClassName}>{title}</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group-compact">
          <label className="form-label-compact" htmlFor={`${cardClassName}-name`}>
            Full Name
          </label>
          <input
            id={`${cardClassName}-name`}
            name="fullName"
            type="text"
            className={`form-control form-control-compact ${errors.fullName ? 'is-invalid' : ''}`}
            placeholder="e.g. Rahul Sharma"
            value={values.fullName}
            onChange={handleChange}
            required
          />
          {errors.fullName && (
            <span className="form-error">{errors.fullName}</span>
          )}
        </div>

        <div className="form-group-compact">
          <label className="form-label-compact" htmlFor={`${cardClassName}-phone`}>
            Mobile / WhatsApp Number
          </label>
          <input
            id={`${cardClassName}-phone`}
            name="phone"
            type="tel"
            inputMode="numeric"
            maxLength={12}
            className={`form-control form-control-compact ${errors.phone ? 'is-invalid' : ''}`}
            placeholder="e.g. 9876543210"
            value={values.phone}
            onChange={handleChange}
            required
          />
          {errors.phone && <span className="form-error">{errors.phone}</span>}
        </div>

        <div className="form-group-compact">
          <label className="form-label-compact" htmlFor={`${cardClassName}-units`}>
            Monthly Electricity Consumption (Units)
          </label>
          <input
            id={`${cardClassName}-units`}
            name="units"
            type="number"
            inputMode="numeric"
            min={1}
            step={1}
            className={`form-control form-control-compact ${errors.units ? 'is-invalid' : ''}`}
            placeholder="e.g. 350"
            value={values.units}
            onChange={handleChange}
            required
          />
          {errors.units && <span className="form-error">{errors.units}</span>}
        </div>

        <Button type="submit" variant="navy" fullWidth>
          {submitLabel} <ArrowRight size={14} />
        </Button>
      </form>
    </div>
  );
}

export default ConsultationForm;
