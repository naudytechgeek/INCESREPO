const Document = require('../models/Document');
const User = require('../models/User');
const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

// Obtener documentos del usuario actual
exports.getUserDocuments = async (req, res) => {
    try {
        const documents = await Document.find({
            destinatario: req.user.id
        })
        .populate('remitente', 'nombre email')
        .sort({ fecha: -1 });
        
        res.json(documents);
    } catch (error) {
        console.error('Error en getUserDocuments:', error);
        res.status(500).json({ message: 'Error al obtener documentos' });
    }
};

// Obtener todos los documentos (solo admin)
exports.getAllDocuments = async (req, res) => {
    try {
        const documents = await Document.find()
            .populate('destinatario', 'nombre email')
            .populate('remitente', 'nombre email')
            .sort({ fecha: -1 });
        
        res.json(documents);
    } catch (error) {
        console.error('Error en getAllDocuments:', error);
        res.status(500).json({ message: 'Error al obtener documentos' });
    }
};

// Crear nuevo documento (solo admin)
exports.createDocument = async (req, res) => {
    try {
        const { titulo, tipo, destinatarioId, contenido } = req.body;
        
        const destinatario = await User.findById(destinatarioId);
        if (!destinatario) {
            return res.status(404).json({ message: 'Destinatario no encontrado' });
        }

        // Crear PDF
        const doc = new PDFDocument();
        const pdfName = `${Date.now()}_${tipo}_${destinatario.email}.pdf`;
        const pdfPath = path.join(__dirname, '../../pdfs', pdfName);
        
        const stream = fs.createWriteStream(pdfPath);
        doc.pipe(stream);

        // Contenido del PDF
        doc.fontSize(20).text('INCES - Sistema Interno', { align: 'center' });
        doc.moveDown();
        doc.fontSize(16).text(tipo.toUpperCase(), { align: 'center' });
        doc.moveDown();
        doc.fontSize(12).text(`Fecha: ${new Date().toLocaleDateString()}`);
        doc.text(`Destinatario: ${destinatario.nombre} (${destinatario.email})`);
        doc.text(`Remitente: ${req.user.nombre} (${req.user.email})`);
        doc.moveDown();
        doc.fontSize(14).text('ASUNTO:');
        doc.fontSize(12).text(titulo);
        doc.moveDown();
        doc.fontSize(12).text(contenido);
        
        // Licencia Creative Commons
        doc.moveDown(2);
        doc.fontSize(8).text('Este documento está bajo licencia Creative Commons BY-NC-SA 4.0', { align: 'center' });
        doc.text('https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es', { align: 'center' });

        doc.end();

        // Guardar en base de datos
        const document = await Document.create({
            titulo,
            tipo,
            destinatario: destinatarioId,
            remitente: req.user.id,
            contenido,
            pdfPath: `/pdfs/${pdfName}`
        });

        res.status(201).json(document);
    } catch (error) {
        console.error('Error en createDocument:', error);
        res.status(500).json({ message: 'Error al crear documento' });
    }
};

// Marcar documento como leído
exports.markAsRead = async (req, res) => {
    try {
        const { id } = req.params;
        await Document.findByIdAndUpdate(id, { leido: true });
        res.json({ message: 'Documento marcado como leído' });
    } catch (error) {
        console.error('Error en markAsRead:', error);
        res.status(500).json({ message: 'Error al actualizar documento' });
    }
};
