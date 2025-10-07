import jsPDF from 'jspdf';
import { CertificateConfig } from '../types';

export const generateCertificate = (
  donorName: string,
  amount: number,
  date: string,
  config: CertificateConfig
): jsPDF => {
  // Create A6 landscape document
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a6',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  // Outer border
  doc.setDrawColor(config.primaryColor);
  doc.setLineWidth(2);
  doc.rect(5, 5, pageWidth - 10, pageHeight - 10);

  // Inner border
  doc.setDrawColor(config.secondaryColor);
  doc.setLineWidth(0.5);
  doc.rect(8, 8, pageWidth - 16, pageHeight - 16);

  // Logos (top-right, 20px from border, fixed aspect ratio)
  const logoWidth = 18;
  const logoHeight = 10;
  const logoMargin = 10;
  const logoSpacing = 5;
  const logo1 = '/inspire.png';
  const logo2 = '/profex.png';

  const logoY = logoMargin;
  doc.addImage(
    logo1,
    'PNG',
    pageWidth - logoMargin - logoWidth * 2 - logoSpacing,
    logoY,
    logoWidth,
    logoHeight
  );
  doc.addImage(
    logo2,
    'PNG',
    pageWidth - logoMargin - logoWidth,
    logoY,
    logoWidth,
    logoHeight
  );
  const formatName = (fullName: string) => {
  const parts = fullName.trim().split(' ');
  if (parts.length === 1) {
    return parts[0].charAt(0).toUpperCase() + parts[0].slice(1).toLowerCase();
  } else {
    const first = parts[0].charAt(0).toUpperCase() + parts[0].slice(1).toLowerCase();
    const last = parts[parts.length - 1].charAt(0).toUpperCase() + parts[parts.length - 1].slice(1).toLowerCase();
    return `${first} ${last}`;
  }
};


  // Title (Donation Voucher) - centered, 20px below top border
  doc.setFont('times', 'italic');
  doc.setFontSize(22);
  doc.setTextColor(config.primaryColor);
doc.text(
  'Donation Voucher',
  pageWidth / 2,
  logoY + logoHeight + 10, // 20 px below the logos
  { align: 'center' }
);

  // Donation details
  const lineY = logoMargin + logoHeight + 20;
  doc.setFont('times', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(0, 0, 0);

  doc.text(`NAME: ${formatName(donorName)}`, 15, lineY + 5);
  doc.text(
    `DATE: ${new Date(date).toLocaleDateString('en-IN')}`,
    pageWidth - 15,
    lineY+5,
    { align: 'right' }
  );

  // Add spacing between name and amount
  doc.text(
    `Amount Recieved: RS ${amount.toLocaleString('en-IN')}`,
    15,
    lineY + 15
  );

  // Thank-you note (centered, above signatures)
  doc.setFont('times', 'italic');
  doc.setFontSize(15);
  doc.text(
    'Thank you for your donation. May Allah bless you.',
    pageWidth / 2,
    lineY + 30,
    { align: 'center' }
  );

  // Signatures
  const sigY = pageHeight - 20;
  doc.setFont('times', 'italic');
  doc.setFontSize(14);
  doc.text('K M A Azeez', 15, sigY-1);
  doc.setFont('times', 'normal');
  doc.text('Treasurer', 17, sigY + 5);

  doc.setFont('times', 'italic');
  doc.setFontSize(14);
  doc.text('Shukkoor Swalahi', pageWidth - 15, sigY-1, { align: 'right' });
  doc.setFont('times', 'normal');
  doc.text('Gen Secretary', pageWidth - 17, sigY + 5, { align: 'right' });

  return doc;
};


