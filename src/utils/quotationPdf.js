import { jsPDF } from 'jspdf';
import { SITE_CONFIG } from '../config/siteConfig';

/**
 * Generates and downloads a branded VD SOLAR Quotation PDF using jsPDF.
 */
export function downloadQuotationPdf(quotation) {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 44;
  const contentWidth = pageWidth - margin * 2;
  const today = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  // Header band
  doc.setFillColor(16, 59, 122); // #103B7A
  doc.rect(0, 0, pageWidth, 86, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text('VD SOLAR', margin, 40);

  doc.setTextColor(243, 146, 22); // #F39216
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.text('Energy That Never Ends  |  Solar Power Services', margin, 59);

  doc.setTextColor(220, 232, 248);
  doc.setFontSize(10);
  doc.text(`Date: ${today}`, pageWidth - margin, 40, { align: 'right' });
  doc.text(`Wardha, Maharashtra`, pageWidth - margin, 58, { align: 'right' });

  // Title
  let y = 120;
  doc.setTextColor(16, 59, 122);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('SOLAR SYSTEM QUOTATION ESTIMATE', margin, y);

  // Customer box
  y += 18;
  doc.setFillColor(234, 243, 252);
  doc.setDrawColor(216, 228, 242);
  doc.roundedRect(margin, y, contentWidth, 74, 4, 4, 'FD');

  doc.setTextColor(16, 59, 122);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('Customer Details', margin + 14, y + 20);

  doc.setTextColor(52, 64, 84);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.text(`Full Name: ${quotation.customer.fullName}`, margin + 14, y + 40);
  doc.text(`Mobile / WhatsApp: ${quotation.customer.phone}`, margin + 14, y + 58);
  doc.text(
    `Monthly Consumption: ${quotation.customer.units} Units`,
    margin + contentWidth / 2,
    y + 40
  );
  doc.text(`Pricing Tier: ${quotation.tierNote}`, margin + contentWidth / 2, y + 58);

  // Helper to draw quotation card
  const drawCard = (title, data, startY, accentR, accentG, accentB) => {
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(216, 228, 242);
    doc.roundedRect(margin, startY, contentWidth, 118, 4, 4, 'FD');

    doc.setFillColor(accentR, accentG, accentB);
    doc.rect(margin, startY, 5, 118, 'F');

    doc.setTextColor(16, 59, 122);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12.5);
    doc.text(title, margin + 18, startY + 24);

    doc.setTextColor(52, 64, 84);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10.5);
    doc.text(
      `Recommended Capacity: ${data.capacityKw} KW`,
      margin + 18,
      startY + 48
    );
    doc.text(`Number of Panels: ${data.panelCount} Panels`, margin + 18, startY + 67);
    doc.text(`Panel Wattage: ${data.panelWattage} Wp`, margin + 18, startY + 86);

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(16, 59, 122);
    doc.text(`Estimated Amount: ${data.amountText}`, margin + 18, startY + 106);
  };

  y += 96;
  drawCard(
    'RESIDENTIAL SOLAR QUOTATION',
    quotation.residential,
    y,
    243,
    146,
    22
  );

  y += 136;
  drawCard(
    'COMMERCIAL SOLAR QUOTATION',
    quotation.commercial,
    y,
    16,
    59,
    122
  );

  // Note on GST & Disclaimer
  y += 142;
  doc.setFillColor(255, 245, 233);
  doc.setDrawColor(246, 223, 194);
  doc.roundedRect(margin, y, contentWidth, 64, 4, 4, 'FD');

  doc.setTextColor(16, 59, 122);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('Important Note & Disclaimer:', margin + 12, y + 18);

  doc.setTextColor(52, 64, 84);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  const disclaimerLines = doc.splitTextToSize(
    `${quotation.disclaimer} Prices shown exclude GST unless specified by VD Solar.`,
    contentWidth - 24
  );
  doc.text(disclaimerLines, margin + 12, y + 35);

  // Footer contact block
  y += 92;
  doc.setDrawColor(216, 228, 242);
  doc.line(margin, y, pageWidth - margin, y);

  doc.setTextColor(71, 84, 103);
  doc.setFontSize(9.5);
  doc.text(
    `VD Solar Power Services  |  Phone: ${SITE_CONFIG.primaryPhone}  |  WhatsApp: ${SITE_CONFIG.whatsappDisplay}`,
    margin,
    y + 20
  );
  doc.text(
    `Email: ${SITE_CONFIG.email}  |  ${SITE_CONFIG.addressSingleLine}`,
    margin,
    y + 36
  );

  const safeName = quotation.customer.fullName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  doc.save(`VD-Solar-Quotation-${safeName || 'Estimate'}.pdf`);
}
