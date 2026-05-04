import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { confirmAction, showSuccess, showError } from '../utils/sweetalert';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { FaFilePdf, FaCheckCircle } from 'react-icons/fa';

const DocumentList = ({ user }) => {
    const [documents, setDocuments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDocuments();
    }, []);

    const fetchDocuments = async () => {
        try {
            const endpoint = user?.role === 'admin' ? '/documents/all' : '/documents/my-documents';
            const response = await api.get(endpoint);
            setDocuments(response.data);
        } catch (error) {
            console.error(error);
            showError('Error', 'No se pudieron cargar los documentos');
        } finally {
            setLoading(false);
        }
    };

    const markAsRead = async (docId) => {
        const confirmed = await confirmAction('Marcar como leído', '¿Confirmas que has leído este documento?');
        if (!confirmed) return;

        try {
            await api.put(`/documents/${docId}/read`);
            showSuccess('Documento marcado como leído');
            fetchDocuments();
        } catch (error) {
            console.error(error);
            showError('Error', 'No se pudo marcar como leído');
        }
    };

    // ========== ÚNICA FUNCIÓN DE DESCARGA ==========
    const handleDownloadPDF = async (pdfPath, titulo) => {
        try {
            console.log('📥 Intentando descargar:', pdfPath);
            
            const token = localStorage.getItem('token');
            if (!token) {
                showError('Error', 'No hay sesión activa');
                return;
            }

            const baseURL = 'http://localhost:5000';
            const url = `${baseURL}${pdfPath}`;
            
            console.log('🔗 URL completa:', url);

            const response = await fetch(url, {
                method: 'GET',
                headers: {
                    'x-auth-token': token,
                    'Accept': 'application/pdf'
                }
            });

            console.log('📊 Respuesta del servidor:', response.status);

            if (!response.ok) {
                if (response.status === 404) {
                    throw new Error('Archivo no encontrado en el servidor');
                } else if (response.status === 401) {
                    throw new Error('No autorizado');
                } else {
                    throw new Error(`Error HTTP: ${response.status}`);
                }
            }

            const blob = await response.blob();
            console.log('📦 Tamaño del blob:', blob.size, 'bytes');

            if (blob.size === 0) {
                throw new Error('El archivo está vacío');
            }

            const fileName = `${titulo.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.pdf`;
            
            const downloadUrl = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = downloadUrl;
            link.download = fileName;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(downloadUrl);
            
            showSuccess('Descarga completada', `El archivo ${fileName} se ha descargado`);
            
        } catch (error) {
            console.error('❌ Error detallado:', error);
            
            if (error.message.includes('Failed to fetch')) {
                showError('Error de conexión', 'No se pudo conectar con el servidor. Verifica que el backend esté corriendo en el puerto 5000');
            } else if (error.message.includes('404')) {
                showError('Archivo no encontrado', 'El PDF no existe en el servidor');
            } else if (error.message.includes('401')) {
                showError('No autorizado', 'Tu sesión ha expirado. Inicia sesión nuevamente');
            } else {
                showError('Error', error.message || 'No se pudo descargar el PDF');
            }
        }
    };
    // ==============================================

    const getBadgeClass = (tipo) => {
        switch(tipo) {
            case 'memorandum': return 'badge-memorandum';
            case 'amonestacion': return 'badge-amonestacion';
            case 'informe': return 'badge-informe';
            default: return '';
        }
    };

    if (loading) return <div className="container">Cargando...</div>;

    return (
        <div className="container">
            <div className="card">
                <h2 style={{ marginBottom: '20px', color: 'var(--azul-claro)' }}>
                    {user?.role === 'admin' ? 'Todos los documentos' : 'Mis documentos'}
                </h2>

                {documents.length === 0 ? (
                    <p style={{ textAlign: 'center', padding: '40px' }}>
                        No hay documentos disponibles
                    </p>
                ) : (
                    <ul className="document-list">
                        {documents.map(doc => (
                            <li key={doc._id} className="document-item">
                                <div className="document-info">
                                    <h4>{doc.titulo}</h4>
                                    <div style={{ marginBottom: '5px' }}>
                                        <span className={`document-badge ${getBadgeClass(doc.tipo)}`}>
                                            {doc.tipo.toUpperCase()}
                                        </span>
                                        {!doc.leido && user?.role !== 'admin' && (
                                            <span style={{ 
                                                marginLeft: '10px', 
                                                color: 'var(--rojo)',
                                                fontSize: '12px'
                                            }}>
                                                Nuevo
                                            </span>
                                        )}
                                    </div>
                                    <p style={{ fontSize: '14px', color: 'var(--gris)' }}>
                                        {doc.contenido.substring(0, 150)}...
                                    </p>
                                    <p style={{ fontSize: '12px', color: 'var(--gris)' }}>
                                        <strong>Remitente:</strong> {doc.remitente?.nombre} ({doc.remitente?.email})
                                    </p>
                                    {user?.role === 'admin' && (
                                        <p style={{ fontSize: '12px', color: 'var(--gris)' }}>
                                            <strong>Destinatario:</strong> {doc.destinatario?.nombre} ({doc.destinatario?.email})
                                        </p>
                                    )}
                                    <p style={{ fontSize: '12px', color: 'var(--gris)' }}>
                                        {format(new Date(doc.fecha), "d 'de' MMMM 'de' yyyy, HH:mm", { locale: es })}
                                    </p>
                                </div>
                                
                                <div style={{ display: 'flex', gap: '10px' }}>
                                    {!doc.leido && user?.role !== 'admin' && (
                                        <button 
                                            className="btn btn-success"
                                            onClick={() => markAsRead(doc._id)}
                                            style={{ display: 'flex', alignItems: 'center', gap: '5px' }}
                                        >
                                            <FaCheckCircle />
                                            Marcar leído
                                        </button>
                                    )}
                                    <button 
                                        className="btn btn-primary"
                                        onClick={() => handleDownloadPDF(doc.pdfPath, doc.titulo)}
                                        style={{ display: 'flex', alignItems: 'center', gap: '5px' }}
                                    >
                                        <FaFilePdf />
                                        Descargar PDF
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
};

export default DocumentList;
