import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { FaFilePdf, FaDownload } from 'react-icons/fa';
import { showError } from '../utils/sweetalert';

const LoginReport = () => {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [downloading, setDownloading] = useState(false);

    useEffect(() => {
        fetchLogs();
    }, []);

    const fetchLogs = async () => {
        try {
            const response = await api.get('/logs/logins');
            setLogs(response.data);
        } catch (error) {
            console.error(error);
            showError('Error', 'No se pudieron cargar los reportes');
        } finally {
            setLoading(false);
        }
    };

    const handleDownloadPDF = async () => {
        setDownloading(true);
        try {
            // Usar fetch directamente para manejar la descarga del blob
            const token = localStorage.getItem('token');
            const response = await fetch('http://localhost:5000/api/logs/report/pdf', {
                method: 'GET',
                headers: {
                    'x-auth-token': token,
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) {
                throw new Error('Error al generar PDF');
            }

            // Convertir respuesta a blob
            const blob = await response.blob();
            
            // Crear URL del blob y descargar
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `reporte-logins-${format(new Date(), 'yyyy-MM-dd')}.pdf`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
            
        } catch (error) {
            console.error('Error descargando PDF:', error);
            showError('Error', 'No se pudo descargar el PDF');
        } finally {
            setDownloading(false);
        }
    };

    if (loading) return <div className="container">Cargando...</div>;

    return (
        <div className="container">
            <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <h2 style={{ color: 'var(--azul-claro)' }}>
                        Reporte de Inicios de Sesión
                    </h2>
                    <button 
                        className="btn btn-primary"
                        onClick={handleDownloadPDF}
                        disabled={downloading}
                        style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                    >
                        <FaDownload />
                        {downloading ? 'Generando PDF...' : 'Descargar PDF'}
                    </button>
                </div>

                <div className="report-container">
                    <table className="report-table">
                        <thead>
                            <tr>
                                <th>Usuario</th>
                                <th>Email</th>
                                <th>Fecha y Hora</th>
                                <th>Dirección IP</th>
                                <th>Navegador</th>
                            </tr>
                        </thead>
                        <tbody>
                            {logs.map(log => (
                                <tr key={log._id}>
                                    <td>{log.usuario?.nombre || 'N/A'}</td>
                                    <td>{log.email || log.usuario?.email || 'N/A'}</td>
                                    <td>
                                        {log.fecha ? format(new Date(log.fecha), "d 'de' MMMM 'de' yyyy, HH:mm:ss", { locale: es }) : 'N/A'}
                                    </td>
                                    <td>{log.ip || 'N/A'}</td>
                                    <td>{log.userAgent ? log.userAgent.substring(0, 50) + '...' : 'N/A'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {logs.length === 0 && (
                        <p style={{ textAlign: 'center', padding: '40px' }}>
                            No hay registros de inicio de sesión
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default LoginReport;
