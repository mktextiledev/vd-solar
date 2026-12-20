import { SITE_CONFIG } from '../config/siteConfig';
import {
  PANEL_WATTAGE,
  QUOTATION_DISCLAIMER,
  SOLAR_PRICING_TIERS,
} from '../config/solarPricing';

/**
 * Formats an INR integer cleanly (e.g. 195000 -> "₹1,95,000").
 */
export function formatInr(amount) {
  if (typeof amount !== 'number' || Number.isNaN(amount)) {
    return 'Confirmation Required by VD Solar';
  }
  return `₹${amount.toLocaleString('en-IN')}`;
}

/**
 * Validates the shared 3-field solar enquiry inputs:
 * - fullName: non-empty
 * - phone: valid Indian 10-digit mobile number (starts with 6-9)
 * - units: positive numeric value
 */
export function validateSolarEnquiry({ fullName, phone, units }) {
  const errors = {};

  if (!fullName || !fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  } else if (fullName.trim().length < 2) {
    errors.fullName = 'Please enter a valid full name.';
  }

  const digits = (phone || '').replace(/\D/g, '');
  const normalizedPhone =
    digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;

  if (!normalizedPhone) {
    errors.phone = 'Please enter your mobile or WhatsApp number.';
  } else if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
    errors.phone = 'Please enter a valid 10-digit Indian mobile number.';
  }

  const numericUnits = Number(units);
  if (units === '' || units === null || units === undefined) {
    errors.units = 'Please enter your monthly electricity units.';
  } else if (
    Number.isNaN(numericUnits) ||
    !Number.isFinite(numericUnits) ||
    numericUnits <= 0
  ) {
    errors.units = 'Monthly units must be a positive number.';
  } else if (numericUnits > 50000) {
    errors.units = 'Please enter a valid monthly consumption in units.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    cleaned: {
      fullName: (fullName || '').trim(),
      phone: normalizedPhone,
      units: Math.round(numericUnits),
    },
  };
}

/**
 * Centralized Solar Calculation Engine.
 * Uses SOLAR_PRICING_TIERS without guessing missing prices or adding GST.
 */
export function calculateSolarQuotation({ fullName, phone, units }) {
  const numericUnits = Math.round(Number(units));

  const matchedTier = SOLAR_PRICING_TIERS.find(
    (tier) => numericUnits >= tier.minUnits && numericUnits <= tier.maxUnits
  );

  // For >850 units/month, estimate required KW (~120 units/KW/month) and flag pricing for confirmation.
  const capacityKw = matchedTier
    ? matchedTier.capacityKw
    : Math.max(8, Math.ceil(numericUnits / 120));

  const panelCount = Math.ceil((capacityKw * 1000) / PANEL_WATTAGE);

  const residentialAmount = matchedTier ? matchedTier.residentialAmount : null;
  const commercialAmount = matchedTier ? matchedTier.commercialAmount : null;

  const residentialAmountText =
    residentialAmount !== null
      ? formatInr(residentialAmount)
      : 'Custom Quote – Confirmation Required by VD Solar';

  const commercialAmountText =
    commercialAmount !== null
      ? formatInr(commercialAmount)
      : 'Pending Confirmation by VD Solar (Site Assessment Required)';

  return {
    customer: {
      fullName,
      phone,
      units: numericUnits,
    },
    panelWattage: PANEL_WATTAGE,
    capacityKw,
    panelCount,
    isCustomCapacity: !matchedTier,
    tierNote: matchedTier ? matchedTier.note : 'Above 850 units/month (Custom Capacity)',
    residential: {
      capacityKw,
      panelCount,
      panelWattage: PANEL_WATTAGE,
      amount: residentialAmount,
      amountText: residentialAmountText,
      needsConfirmation: residentialAmount === null,
    },
    commercial: {
      capacityKw,
      panelCount,
      panelWattage: PANEL_WATTAGE,
      amount: commercialAmount,
      amountText: commercialAmountText,
      needsConfirmation: commercialAmount === null,
    },
    disclaimer: QUOTATION_DISCLAIMER,
  };
}

/**
 * Generates the prefilled WhatsApp message & URL for https://wa.me/919763987251.
 * Note: Opens WhatsApp with prefilled text; customer presses Send.
 */
export function buildWhatsAppQuotationUrl(quotation) {
  const { customer, residential, commercial } = quotation;

  const message = [
    'Hello VD Solar Team,',
    'I would like to enquire about a solar installation.',
    '',
    'Customer Details:',
    `Name: ${customer.fullName}`,
    `Mobile: ${customer.phone}`,
    `Monthly Consumption: ${customer.units} Units`,
    '',
    'Residential Recommendation:',
    `Capacity: ${residential.capacityKw} KW`,
    `Panels: ${residential.panelCount} (${residential.panelWattage}W each)`,
    `Estimated Amount: ${residential.amountText}`,
    '',
    'Commercial Recommendation:',
    `Capacity: ${commercial.capacityKw} KW`,
    `Panels: ${commercial.panelCount} (${commercial.panelWattage}W each)`,
    `Estimated Amount: ${commercial.amountText}`,
    '',
    'Please contact me for further consultation.',
  ].join('\n');

  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}
