const LoginLog = require('../models/LoginLog');
const PDFDocument = require('pdfkit');

exports.generateLoginReportPDF = async (req, res) => {
    try {
        const logs = await LoginLog.find()
            .populate('usuario', 'nombre email')
            .sort({ fecha: -1 })
            .limit(100);

        const doc = new PDFDocument({ margin: 30, size: 'A4' });
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'attachment; filename=reporte-logins.pdf');
        doc.pipe(res);

        doc.fontSize(20).text('INCES - Reporte de Inicios de Sesión', { align: 'center' });
        doc.moveDown();
        doc.fontSize(12).text(`Fecha: ${new Date().toLocaleString()}`, { align: 'right' });
        doc.moveDown(2);

        if (logs.length === 0) {
            doc.fontSize(14).text('No hay registros.', { align: 'center' });
            doc.end();
            return;
        }

        // Tabla
        const colWidths = [60, 150, 200, 80, 100];
        let y = 180;
        doc.font('Helvetica-Bold').fontSize(10);
        doc.text('#', 30, y);
        doc.text('Usuario', 30 + colWidths[0], y);
        doc.text('Email', 30 + colWidths[0] + colWidths[1], y);
        doc.text('Fecha', 30 + colWidths[0] + colWidths[1] + colWidths[2], y);
        doc.text('IP', 30 + colWidths[0] + colWidths[1] + colWidths[2] + colWidths[3], y);
        doc.moveTo(30, y + 15).lineTo(30 + colWidths.Sum(), y + 15).stroke();

        y += 25;
        doc.font('Helvetica').fontSize(9);
        logs.forEach((log, i) => {
            if (y > 700) {
                doc.addPage();
                y = 50;
                doc.font('Helvetica-Bold').fontSize(10);
                doc.text('#', 30, y);
                doc.text('Usuario', 30 + colWidths[0], y);
                doc.text('Email', 30 + colWidths[0] + colWidths[1], y);
                doc.text('Fecha', 30 + colWidths[0] + colWidths[1] + colWidths[2], y);
                doc.text('IP', 30 + colWidths[0] + colWidths[1] + colWidths[2] + colWidths[3], y);
                doc.moveTo(30, y + 15).lineTo(30 + colWidths.Sum(), y + 15).stroke();
                y += 25;
                doc.font('Helvetica').fontSize(9);
            }
            doc.text((i+1).toString(), 30, y);
            doc.text(log.usuario?.nombre?.substring(0,20) || 'N/A', 30 + colWidths[0], y);
            doc.text(log.email?.substring(0,25) || 'N/A', 30 + colWidths[0] + colWidths[1], y);
            doc.text(new Date(log.fecha).toLocaleString(), 30 + colWidths[0] + colWidths[1] + colWidths[2], y);
            doc.text(log.ip || 'N/A', 30 + colWidths[0] + colWidths[1] + colWidths[2] + colWidths[3], y);
            y += 25;
        });

        doc.moveDown(2);
        doc.fontSize(8).text('Reporte generado por Sistema Interno INCES - CC BY-NC-SA 4.0', { align: 'center' });
        doc.end();
    } catch (error) {
        console.error('Error PDF:', error);
        res.status(500).json({ message: 'Error al generar PDF' });
    }
};
