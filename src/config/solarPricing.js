/**
 * Centralized Solar Pricing & Sizing Configuration (Source of Truth).
 *
 * IMPORTANT:
 * - Residential prices below reflect the supplied preliminary rate chart.
 * - GST is NOT added automatically.
 * - Unsupplied commercial chart rates and capacities above 7 KW are flagged
 *   for administrator confirmation rather than guessed.
 */
export const PANEL_WATTAGE = 550; // Standard 550 Wp solar panel (configurable)

export const QUOTATION_DISCLAIMER =
  'Final quotation is subject to site inspection, technical feasibility, installation requirements and confirmation by VD Solar.';

/**
 * Monthly electricity consumption (units) -> recommended system tier.
 * Preliminary visible residential rates from the supplied chart:
 * 1 KW – ₹1,00,000
 * 2 KW – ₹1,30,000
 * 3 KW – ₹1,95,000
 * 3.5 KW – ₹2,10,000
 * 4 KW – ₹2,50,000
 * 5 KW – ₹3,00,000
 * 6 KW – ₹3,30,000
 * 6 KW (additional consumption range) – ₹3,40,000
 * 7 KW – ₹3,90,000
 */
export const SOLAR_PRICING_TIERS = [
  {
    id: '1kw',
    minUnits: 1,
    maxUnits: 120,
    capacityKw: 1,
    residentialAmount: 100000,
    commercialAmount: null, // Pending client commercial chart confirmation
    note: 'Up to 120 units/month',
  },
  {
    id: '2kw',
    minUnits: 121,
    maxUnits: 240,
    capacityKw: 2,
    residentialAmount: 130000,
    commercialAmount: null,
    note: '121 – 240 units/month',
  },
  {
    id: '3kw',
    minUnits: 241,
    maxUnits: 360,
    capacityKw: 3,
    residentialAmount: 195000,
    commercialAmount: null,
    note: '241 – 360 units/month',
  },
  {
    id: '3.5kw',
    minUnits: 361,
    maxUnits: 420,
    capacityKw: 3.5,
    residentialAmount: 210000,
    commercialAmount: null,
    note: '361 – 420 units/month',
  },
  {
    id: '4kw',
    minUnits: 421,
    maxUnits: 480,
    capacityKw: 4,
    residentialAmount: 250000,
    commercialAmount: null,
    note: '421 – 480 units/month',
  },
  {
    id: '5kw',
    minUnits: 481,
    maxUnits: 600,
    capacityKw: 5,
    residentialAmount: 300000,
    commercialAmount: null,
    note: '481 – 600 units/month',
  },
  {
    id: '6kw-base',
    minUnits: 601,
    maxUnits: 680,
    capacityKw: 6,
    residentialAmount: 330000,
    commercialAmount: null,
    note: '601 – 680 units/month',
  },
  {
    id: '6kw-high',
    minUnits: 681,
    maxUnits: 740,
    capacityKw: 6,
    residentialAmount: 340000,
    commercialAmount: null,
    note: '681 – 740 units/month (additional consumption range)',
  },
  {
    id: '7kw',
    minUnits: 741,
    maxUnits: 850,
    capacityKw: 7,
    residentialAmount: 390000,
    commercialAmount: null,
    note: '741 – 850 units/month',
  },
];
