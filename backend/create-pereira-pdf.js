const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

const pdfPath = path.join(__dirname, 'pdfs', '1771109599537_informe_pereira@inces.gob.ve.pdf');
const doc = new PDFDocument();
const stream = fs.createWriteStream(pdfPath);

doc.pipe(stream);

// Contenido del PDF
doc.fontSize(20).text('INCES - Sistema Interno', { align: 'center' });
doc.moveDown();
doc.fontSize(16).text('INFORME', { align: 'center' });
doc.moveDown();
doc.fontSize(12).text('Para: pereira@inces.gob.ve', { align: 'left' });
doc.moveDown();
doc.fontSize(12).text('Fecha: ' + new Date().toLocaleDateString(), { align: 'left' });
doc.moveDown();
doc.fontSize(12).text('Asunto: Informe de actividades', { align: 'left' });
doc.moveDown();
doc.fontSize(12).text('Se hace constar que el presente informe corresponde a las actividades realizadas.', { align: 'left' });
doc.moveDown(2);
doc.fontSize(10).text('Atentamente,', { align: 'left' });
doc.fontSize(10).text('Administración INCES', { align: 'left' });
doc.moveDown(2);
doc.fontSize(8).text('Este documento está bajo licencia Creative Commons BY-NC-SA 4.0', { align: 'center' });

doc.end();

stream.on('finish', () => {
    console.log('✅ PDF creado exitosamente en:');
    console.log('   ' + pdfPath);
});

stream.on('error', (err) => {
    console.error('❌ Error creando PDF:', err);
});
