import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

/**
 * Revault Motors - Official PDF Certificate & Invoice Generator
 */

export function generateInspectionReportPdf(car) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const primaryColor = [15, 23, 42]; // Slate 900
  const goldColor = [217, 119, 6];   // Amber 600
  const grayText = [100, 116, 139];   // Slate 500
  const greenText = [16, 185, 129];  // Emerald 500

  // 1. Header Banner
  doc.setFillColor(...primaryColor);
  doc.rect(0, 0, 210, 36, 'F');

  // Brand Name & Tagline
  doc.setTextColor(245, 158, 11); // Amber
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.text('REVAULT MOTORS', 14, 16);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(203, 213, 225);
  doc.text('TRUST-FIRST 150-POINT DIAGNOSTIC & CERTIFICATION REPORT', 14, 23);
  doc.text(`Official Cert ID: CERT-RV-${car.id.toUpperCase()}-${car.year}`, 14, 29);

  // Score Badge in Header
  doc.setFillColor(245, 158, 11);
  doc.roundedRect(155, 6, 42, 24, 3, 3, 'F');
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.text('INSPECTION SCORE', 160, 13);
  doc.setFontSize(16);
  doc.text(`${car.inspectionScore || 98} / 100`, 164, 23);

  // 2. Vehicle Overview Table
  doc.setTextColor(...primaryColor);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('1. Vehicle Identity & Technical Specifications', 14, 46);

  const vehicleDetails = [
    ['Vehicle Make & Model', `${car.make} ${car.model} (${car.variant || ''})`, 'Manufacturing Year', `${car.year}`],
    ['Odometer Reading', `${Number(car.kmDriven).toLocaleString()} km`, 'Fuel & Transmission', `${car.fuelType} | ${car.transmission}`],
    ['VIN / Chassis No.', `${car.trustData?.vin || 'VERIFIED-CHASSIS'}`, 'Registration Number', `${car.trustData?.registrationNumber || 'N/A'}`],
    ['Ownership History', `${car.ownerCount === 1 ? '1st Single Owner' : car.ownerCount + ' Owners'}`, 'Accident History', `${car.accidentHistory || 'CLEAN (0 Accidents)'}`],
    ['Inspection Date', `${car.inspectionReport?.inspectionDate || new Date().toISOString().split('T')[0]}`, 'Certified Inspector', `${car.inspectionReport?.certifiedBy || 'Senior Revault Inspector'}`]
  ];

  autoTable(doc, {
    startY: 50,
    body: vehicleDetails,
    theme: 'grid',
    styles: { fontSize: 8.5, cellPadding: 2.2, font: 'helvetica' },
    columnStyles: {
      0: { fontStyle: 'bold', fillColor: [248, 250, 252], textColor: [51, 65, 85], cellWidth: 42 },
      1: { cellWidth: 55, textColor: [15, 23, 42] },
      2: { fontStyle: 'bold', fillColor: [248, 250, 252], textColor: [51, 65, 85], cellWidth: 42 },
      3: { cellWidth: 43, textColor: [15, 23, 42] }
    }
  });

  // 3. 150-Point Diagnostic Checklist
  let lastY = doc.lastAutoTable.finalY + 8;
  doc.setTextColor(...primaryColor);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('2. 150-Point Physical & OBD-II Diagnostic Results', 14, lastY);

  const tableRows = [];
  const categories = car.inspectionReport?.categories || [
    {
      name: 'Engine & Powertrain',
      score: 100,
      items: [
        { label: 'Turbo Boost & Compression Balance', status: 'PASS', notes: 'Optimal pressure, zero lifter noise' },
        { label: 'Oil Viscosity & Gasket Seals', status: 'PASS', notes: 'Fresh fluid, 0 seepage detected' }
      ]
    },
    {
      name: 'Brakes & Tyres',
      score: 96,
      items: [
        { label: 'Tyre Tread Depths (Front/Rear Avg)', status: 'PASS', notes: '6.5mm average remaining life' },
        { label: 'Brake Rotor Runout & Pads', status: 'PASS', notes: '85% friction pad thickness intact' }
      ]
    },
    {
      name: 'Electricals & Diagnostics',
      score: 100,
      items: [
        { label: 'OBD-II Fault Codes (DTC)', status: 'PASS', notes: 'Zero pending or active MIL trouble codes' },
        { label: '12V Battery Health & Alternator', status: 'PASS', notes: '12.7V resting, 96% state-of-health' }
      ]
    },
    {
      name: 'Structure & Paint Thickness',
      score: 95,
      items: [
        { label: 'Paint Depth Gauge (Microns)', status: 'PASS', notes: '115-125 microns across all metal panels' },
        { label: 'A/B/C Pillars & Apron Spot Welds', status: 'PASS', notes: 'OEM robotic welds untouched' }
      ]
    }
  ];

  categories.forEach(cat => {
    (cat.items || []).forEach(item => {
      tableRows.push([cat.name, item.label, item.status, item.notes || 'Verified to OEM standard']);
    });
  });

  autoTable(doc, {
    startY: lastY + 4,
    head: [['System / Category', 'Inspection Checkpoint', 'Status', 'Technician Diagnostic Notes']],
    body: tableRows,
    theme: 'striped',
    styles: { fontSize: 8, cellPadding: 2.2 },
    headStyles: { fillColor: [15, 23, 42], textColor: [245, 158, 11], fontStyle: 'bold' },
    didParseCell: function(data) {
      if (data.section === 'body' && data.column.index === 2) {
        if (data.cell.raw === 'PASS') {
          data.cell.styles.textColor = [16, 185, 129];
          data.cell.styles.fontStyle = 'bold';
        } else if (data.cell.raw === 'ATTENTION') {
          data.cell.styles.textColor = [217, 119, 6];
          data.cell.styles.fontStyle = 'bold';
        }
      }
    }
  });

  // 4. Verification Stamp & Guarantee Seal
  const footerY = doc.lastAutoTable.finalY + 8;
  if (footerY < 250) {
    doc.setDrawColor(226, 232, 240);
    doc.setFillColor(248, 250, 252);
    doc.roundedRect(14, footerY, 182, 30, 2, 2, 'FD');

    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.text('REVAULT MOTORS TRUST ASSURANCE & 7-DAY RETURN GUARANTEE', 20, footerY + 8);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(100, 116, 139);
    doc.text('• This vehicle has been thoroughly verified using Revault proprietary 150-point robotic & physical diagnostic protocols.', 20, footerY + 14);
    doc.text('• Guaranteed 0 odometer tampering, 0 major flood/structural total-loss history, and verified clean RC title.', 20, footerY + 19);
    doc.text('• Backed by our 7-Day / 500 km No-Questions-Asked Money Back Guarantee & 1-Year Comprehensive Powertrain Warranty.', 20, footerY + 24);

    // Simulated Official Stamp
    doc.setDrawColor(217, 119, 6);
    doc.setLineWidth(0.8);
    doc.circle(178, footerY + 15, 11, 'S');
    doc.setTextColor(217, 119, 6);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.5);
    doc.text('REVAULT', 170, footerY + 13);
    doc.text('CERTIFIED', 169, footerY + 17);
  }

  // Footer page number
  doc.setFontSize(7.5);
  doc.setTextColor(...grayText);
  doc.text('Revault Motors Inc. — Certified Pre-Owned Automotive Technology Platform', 14, 290);
  doc.text(`Generated: ${new Date().toLocaleDateString()}`, 165, 290);

  // Trigger download
  doc.save(`Revault_Inspection_Report_${car.make}_${car.model.replace(/\s+/g, '_')}.pdf`);
}

export function generateInvoicePdf(transaction, car) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const primaryColor = [15, 23, 42]; // Slate 900
  const goldColor = [217, 119, 6];   // Amber 600

  // 1. Header Banner
  doc.setFillColor(...primaryColor);
  doc.rect(0, 0, 210, 36, 'F');

  doc.setTextColor(245, 158, 11);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.text('REVAULT MOTORS', 14, 16);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(203, 213, 225);
  doc.text('OFFICIAL TAX INVOICE & VEHICLE PURCHASE ESCROW RECEIPT', 14, 23);
  doc.text(`Invoice No: ${transaction.invoiceNumber || 'INV-RV-2025-001'} | Date: ${new Date().toLocaleDateString()}`, 14, 29);

  // 2. Buyer & Seller Details
  doc.setTextColor(...primaryColor);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('Buyer Information', 14, 46);
  doc.text('Seller Information', 110, 46);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(51, 65, 85);
  doc.text(`Name: ${transaction.buyer?.name || 'Verified Buyer'}`, 14, 52);
  doc.text(`Email: ${transaction.buyer?.email || 'buyer@revaultmotors.io'}`, 14, 57);
  doc.text(`Phone: ${transaction.buyer?.phone || '+1 (555) 019-2831'}`, 14, 62);
  doc.text(`Delivery: Doorstep Flatbed Concierge`, 14, 67);

  doc.text(`Seller Name: ${transaction.seller?.name || car.seller?.name || 'Verified Seller'}`, 110, 52);
  doc.text(`Escrow ID: ESC-RV-${transaction.id || '8801'}`, 110, 57);
  doc.text(`Payout Status: Revault Trust Escrow Secured`, 110, 62);
  doc.text(`RC Transfer State: California DMV`, 110, 67);

  // 3. Purchased Vehicle
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...primaryColor);
  doc.text('Vehicle Purchased', 14, 78);

  autoTable(doc, {
    startY: 82,
    body: [
      ['Vehicle', `${car.year} ${car.make} ${car.model} (${car.variant || ''})`],
      ['VIN Number', `${car.trustData?.vin || 'WP0AB2A97NS249811'}`],
      ['Registration No.', `${car.trustData?.registrationNumber || 'CA-992-POR'}`],
      ['Odometer', `${Number(car.kmDriven).toLocaleString()} km | Fuel: ${car.fuelType}`]
    ],
    theme: 'grid',
    styles: { fontSize: 8.5, cellPadding: 2.2 },
    columnStyles: {
      0: { fontStyle: 'bold', fillColor: [248, 250, 252], cellWidth: 50 },
      1: { cellWidth: 132 }
    }
  });

  // 4. Financial Breakdown Table
  const lastY = doc.lastAutoTable.finalY + 8;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('Payment & Fee Breakdown', 14, lastY);

  const price = transaction.agreedPrice || car.price;
  const rtoFee = 450;
  const insuranceFee = 320;
  const platformFee = 299;
  const total = price + rtoFee + insuranceFee + platformFee;
  const tokenPaid = transaction.tokenAmount || 2500;
  const balanceDue = total - tokenPaid;

  autoTable(doc, {
    startY: lastY + 4,
    head: [['Item Description', 'Amount ($ / USD)']],
    body: [
      ['Agreed Vehicle Final Purchase Price', `$${price.toLocaleString()}`],
      ['RTO Form 29/30 Title Transfer & Filing Fee', `$${rtoFee.toLocaleString()}`],
      ['1-Year Comprehensive Insurance Endorsement', `$${insuranceFee.toLocaleString()}`],
      ['Revault 150-Point Quality Assurance & Warranty Fee', 'WAIVED (Promo)'],
      ['Platform Concierge & Flatbed Delivery Fee', `$${platformFee.toLocaleString()}`],
      ['TOTAL ON-ROAD AMOUNT', `$${total.toLocaleString()}`],
      ['Hold Token Deposit Paid (Secured in Escrow)', `-$${tokenPaid.toLocaleString()}`],
      ['NET BALANCE PAYABLE AT HANDOVER', `$${balanceDue.toLocaleString()}`]
    ],
    theme: 'striped',
    styles: { fontSize: 8.5, cellPadding: 2.2 },
    headStyles: { fillColor: [15, 23, 42], textColor: [245, 158, 11] },
    columnStyles: {
      0: { cellWidth: 135 },
      1: { fontStyle: 'bold', halign: 'right', cellWidth: 47 }
    }
  });

  // 5. Terms & Guarantee
  const termsY = doc.lastAutoTable.finalY + 8;
  doc.setFontSize(7.5);
  doc.setTextColor(100, 116, 139);
  doc.text('Terms & Conditions:', 14, termsY);
  doc.text('1. The token amount is held in Revault Trust Escrow until physical vehicle inspection & DMV Form 29/30 signing.', 14, termsY + 4);
  doc.text('2. Covered by the 7-Day / 500 km 100% Money-Back Guarantee from date of physical delivery.', 14, termsY + 8);
  doc.text('3. This is an electronically generated valid receipt pursuant to the Digital Automotive Commerce Act.', 14, termsY + 12);

  doc.save(`Revault_Tax_Invoice_${transaction.invoiceNumber || 'INV-001'}.pdf`);
}
