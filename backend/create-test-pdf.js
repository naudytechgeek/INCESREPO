const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

const pdfPath = path.join(__dirname, 'pdfs', 'test-file.pdf');
const doc = new PDFDocument();
const stream = fs.createWriteStream(pdfPath);
doc.pipe(stream);
doc.fontSize(20).text('PDF DE PRUEBA - INCES', { align: 'center' });
doc.moveDown();
doc.fontSize(12).text('Si puedes ver este PDF, el servidor está bien configurado.', { align: 'center' });
doc.end();

stream.on('finish', () => {
    console.log('  ✅ PDF de prueba creado: test-file.pdf');
});
