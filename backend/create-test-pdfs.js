const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

const pdfsToCreate = [
    { name: 'test-yolimar.pdf', title: 'Prueba para Yolimar', content: 'Este es un PDF de prueba para verificar la descarga.' },
    { name: 'test-neomar.pdf', title: 'Prueba para Neomar', content: 'Este es un PDF de prueba para verificar la descarga.' },
    { name: '1771108173350_informe_yolimar@inces.gob.ve.pdf', title: 'Informe para Yolimar', content: 'Contenido del informe para Yolimar.' },
    { name: '1770913839505_memorandum_neomar@inces.gob.ve.pdf', title: 'Memorandum para Neomar', content: 'Contenido del memorandum para Neomar.' }
];

pdfsToCreate.forEach(pdfInfo => {
    const pdfPath = path.join(__dirname, 'pdfs', pdfInfo.name);
    const doc = new PDFDocument();
    const stream = fs.createWriteStream(pdfPath);
    
    doc.pipe(stream);
    doc.fontSize(20).text('INCES - Sistema Interno', { align: 'center' });
    doc.moveDown();
    doc.fontSize(16).text(pdfInfo.title, { align: 'center' });
    doc.moveDown();
    doc.fontSize(12).text(pdfInfo.content, { align: 'left' });
    doc.moveDown();
    doc.fontSize(10).text(`Fecha de generación: ${new Date().toLocaleString()}`, { align: 'right' });
    doc.end();
    
    console.log(`📄 PDF creado: ${pdfInfo.name}`);
});

setTimeout(() => {
    console.log('\n✅ Todos los PDFs de prueba han sido generados');
}, 1000);
