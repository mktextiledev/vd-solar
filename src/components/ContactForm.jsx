import ConsultationForm from './ConsultationForm';

function ContactForm({ onQuotationGenerated }) {
  return (
    <ConsultationForm
      title="Get Your Solar Quotation"
      submitLabel="Calculate Quotation & Enquire"
      cardClassName="contact-form-card"
      titleClassName="contact-form-title"
      onQuotationGenerated={onQuotationGenerated}
    />
  );
}

export default ContactForm;
