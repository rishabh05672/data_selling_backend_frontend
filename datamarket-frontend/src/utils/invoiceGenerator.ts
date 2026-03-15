import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export const generateInvoice = (orderData: any) => {
  const doc = new jsPDF();
  
  // Header
  doc.setFontSize(22);
  doc.setTextColor(30, 41, 59);
  doc.text('DATAMARKET PRO', 14, 22);
  
  doc.setFontSize(10);
  doc.setTextColor(100);
  doc.text('INVOICE #INV-' + orderData.id.slice(0, 8).toUpperCase(), 14, 30);
  doc.text('Date: ' + new Date().toLocaleDateString(), 14, 35);

  // Divider
  doc.setLineWidth(0.5);
  doc.line(14, 40, 196, 40);

  // Client Info
  doc.setFontSize(12);
  doc.setTextColor(30, 41, 59);
  doc.text('Billed To:', 14, 50);
  doc.setFontSize(10);
  doc.setTextColor(100);
  doc.text(orderData.customerName || 'Valued Customer', 14, 56);
  doc.text(orderData.customerEmail || '', 14, 61);

  // Table
  autoTable(doc, {
    startY: 75,
    head: [['Dataset Title', 'Category', 'Amount']],
    body: orderData.items.map((item: any) => [
      item.title,
      item.category,
      `$${item.price}`
    ]),
    headStyles: { fillColor: [59, 130, 246] },
    alternateRowStyles: { fillColor: [248, 250, 252] },
  });

  // Footer / Totals
  const finalY = (doc as any).lastAutoTable.finalY + 10;
  doc.setFontSize(12);
  doc.setTextColor(30, 41, 59);
  doc.text('Total Amount Paid: $' + orderData.total, 140, finalY);
  
  doc.setFontSize(8);
  doc.setTextColor(150);
  doc.text('Thank you for choosing DataMarket Pro. This is a computer generated invoice.', 70, finalY + 40);

  doc.save(`Invoice_${orderData.id.slice(0, 8)}.pdf`);
};
