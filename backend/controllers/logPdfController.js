const LoginLog = require('../models/LoginLog');
const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

// Generar y descargar PDF de reportes de login
exports.generateLoginReportPDF = async (req, res) => {
    try {
        console.log('📄 Generando PDF de reporte de logins...');
        
        // Obtener logs (los últimos 100 para no sobrecargar)
        const logs = await LoginLog.find()
            .populate('usuario', 'nombre email role')
            .sort({ fecha: -1 })
            .limit(100);
        
        // Crear PDF
        const doc = new PDFDocument({ 
            margin: 50,
            size: 'A4',
            info: {
                Title: 'Reporte de Inicios de Sesión - INCES',
                Author: 'Sistema Interno INCES'
            }
        });
        
        // Configurar headers para descarga
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'attachment; filename=reporte-logins.pdf');
        
        // Pipe del PDF a la respuesta
        doc.pipe(res);
        
        // Encabezado del documento
        doc.fontSize(20).font('Helvetica-Bold').text('INCES - Sistema Interno', { align: 'center' });
        doc.moveDown();
        doc.fontSize(16).font('Helvetica-Bold').text('Reporte de Inicios de Sesión', { align: 'center' });
        doc.moveDown();
        doc.fontSize(12).font('Helvetica').text(`Fecha de generación: ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`, { align: 'center' });
        doc.moveDown(2);
        
        // Línea separadora
        doc.strokeColor('#0A2C3E').lineWidth(2).moveTo(50, doc.y).lineTo(550, doc.y).stroke();
        doc.moveDown();
        
        if (logs.length === 0) {
            doc.fontSize(14).text('No hay registros de inicio de sesión', { align: 'center' });
        } else {
            // Encabezados de tabla
            const startY = doc.y;
            const col1 = 50;
            const col2 = 150;
            const col3 = 280;
            const col4 = 380;
            const col5 = 480;
            
            doc.fontSize(10).font('Helvetica-Bold');
            doc.text('Usuario', col1, startY);
            doc.text('Email', col2, startY);
            doc.text('Fecha', col3, startY);
            doc.text('IP', col4, startY);
            doc.text('Navegador', col5, startY);
            
            doc.moveDown();
            doc.font('Helvetica').fontSize(9);
            
            // Datos
            let y = doc.y;
            logs.forEach((log, index) => {
                // Verificar si necesitamos nueva página
                if (y > 750) {
                    doc.addPage();
                    y = 50;
                    
                    // Repetir encabezados en nueva página
                    doc.fontSize(10).font('Helvetica-Bold');
                    doc.text('Usuario', col1, y);
                    doc.text('Email', col2, y);
                    doc.text('Fecha', col3, y);
                    doc.text('IP', col4, y);
                    doc.text('Navegador', col5, y);
                    doc.font('Helvetica').fontSize(9);
                    doc.moveDown();
                    y = doc.y;
                }
                
                const usuario = log.usuario?.nombre || 'N/A';
                const email = log.email || log.usuario?.email || 'N/A';
                const fecha = log.fecha ? new Date(log.fecha).toLocaleString() : 'N/A';
                const ip = log.ip || 'N/A';
                const userAgent = log.userAgent ? log.userAgent.substring(0, 30) + '...' : 'N/A';
                
                doc.text(usuario, col1, y);
                doc.text(email, col2, y);
                doc.text(fecha, col3, y);
                doc.text(ip, col4, y);
                doc.text(userAgent, col5, y);
                
                doc.moveDown();
                y = doc.y;
            });
        }
        
        // Línea separadora final
        doc.moveDown();
        doc.strokeColor('#0A2C3E').lineWidth(1).moveTo(50, doc.y).lineTo(550, doc.y).stroke();
        doc.moveDown();
        
        // Licencia Creative Commons
        doc.fontSize(8).font('Helvetica').text(
            'Este documento está bajo licencia Creative Commons BY-NC-SA 4.0',
            50,
            doc.y,
            { align: 'center' }
        );
        doc.text('https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es', { align: 'center' });
        
        // Finalizar documento
        doc.end();
        
        console.log('✅ PDF generado correctamente');
        
    } catch (error) {
        console.error('❌ Error generando PDF:', error);
        res.status(500).json({ message: 'Error al generar PDF', error: error.message });
    }
};
