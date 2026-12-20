import { useEffect } from 'react';
import {
  AlertCircle,
  Building2,
  Download,
  Home,
  MessageCircle,
  X,
} from 'lucide-react';
import { downloadQuotationPdf } from '../utils/quotationPdf';
import { buildWhatsAppQuotationUrl } from '../utils/solarCalculator';
import Button from './Button';

function QuotationResult({ quotation, onClose }) {
  useEffect(() => {
    if (!quotation) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && onClose) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [quotation, onClose]);

  if (!quotation) return null;

  const whatsappUrl = buildWhatsAppQuotationUrl(quotation);

  return (
    <div
      className="quotation-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quotation-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget && onClose) {
          onClose();
        }
      }}
    >
      <div className="quotation-modal">
        <div className="quotation-modal-topbar">
          <div className="quotation-modal-brand">
            <img
              src="/images/vd-solar-logo.png"
              alt="VD SOLAR – Energy That Never Ends"
              className="quotation-modal-logo"
            />
          </div>
          <button
            type="button"
            className="quotation-modal-close"
            onClick={onClose}
            aria-label="Close quotation popup"
          >
            <X size={20} />
          </button>
        </div>

        <div className="quotation-modal-body">
          <div className="quotation-header">
            <h3 id="quotation-modal-title" className="quotation-title">
              Your Instant <span className="text-orange">Solar Quotation</span>
            </h3>
            <p className="quotation-customer-meta">
              <strong>{quotation.customer.fullName}</strong> &bull;{' '}
              {quotation.customer.phone} &bull;{' '}
              <strong>{quotation.customer.units} Units/month</strong> (
              {quotation.tierNote})
            </p>
          </div>

          <div className="quotation-cards-grid">
            <article className="quotation-card quotation-card-res">
              <div className="quotation-card-head">
                <span
                  className="quotation-card-icon quotation-icon-orange"
                  aria-hidden="true"
                >
                  <Home size={18} />
                </span>
                <h4>RESIDENTIAL SOLAR QUOTATION</h4>
              </div>

              <dl className="quotation-specs">
                <div className="quotation-spec-row">
                  <dt>Recommended Capacity</dt>
                  <dd>{quotation.residential.capacityKw} KW</dd>
                </div>
                <div className="quotation-spec-row">
                  <dt>Number of Panels</dt>
                  <dd>{quotation.residential.panelCount} Panels</dd>
                </div>
                <div className="quotation-spec-row">
                  <dt>Panel Wattage</dt>
                  <dd>{quotation.residential.panelWattage} Wp</dd>
                </div>
                <div className="quotation-spec-row quotation-price-row">
                  <dt>Estimated Amount</dt>
                  <dd>{quotation.residential.amountText}</dd>
                </div>
              </dl>
            </article>

            <article className="quotation-card quotation-card-com">
              <div className="quotation-card-head">
                <span
                  className="quotation-card-icon quotation-icon-navy"
                  aria-hidden="true"
                >
                  <Building2 size={18} />
                </span>
                <h4>COMMERCIAL SOLAR QUOTATION</h4>
              </div>

              <dl className="quotation-specs">
                <div className="quotation-spec-row">
                  <dt>Recommended Capacity</dt>
                  <dd>{quotation.commercial.capacityKw} KW</dd>
                </div>
                <div className="quotation-spec-row">
                  <dt>Number of Panels</dt>
                  <dd>{quotation.commercial.panelCount} Panels</dd>
                </div>
                <div className="quotation-spec-row">
                  <dt>Panel Wattage</dt>
                  <dd>{quotation.commercial.panelWattage} Wp</dd>
                </div>
                <div className="quotation-spec-row quotation-price-row">
                  <dt>Estimated Amount</dt>
                  <dd>{quotation.commercial.amountText}</dd>
                </div>
              </dl>
            </article>
          </div>

          <div className="quotation-actions">
            <Button
              type="button"
              variant="navy"
              onClick={() => downloadQuotationPdf(quotation)}
            >
              <Download size={16} />
              Download Quotation PDF
            </Button>

            <Button
              href={whatsappUrl}
              variant="whatsapp"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={16} />
              Continue to WhatsApp
            </Button>

            <Button type="button" variant="outline-navy" onClick={onClose}>
              Close
            </Button>
          </div>

          <div className="quotation-disclaimer">
            <AlertCircle size={16} aria-hidden="true" />
            <span>
              {quotation.disclaimer} Prices exclude GST unless specified by VD
              Solar.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default QuotationResult;
