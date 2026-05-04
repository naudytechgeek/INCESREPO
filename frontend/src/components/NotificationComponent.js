import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';
import { FaBell, FaComment, FaHeart, FaAt, FaInfoCircle } from 'react-icons/fa';

const NotificationComponent = ({ user }) => {
    const [notificaciones, setNotificaciones] = useState([]);
    const [noLeidas, setNoLeidas] = useState(0);
    const [showPanel, setShowPanel] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (user) {
            fetchNotificaciones();
            // Actualizar cada 30 segundos
            const interval = setInterval(fetchNotificaciones, 30000);
            return () => clearInterval(interval);
        }
    }, [user]);

    const fetchNotificaciones = async () => {
        try {
            setLoading(true);
            const response = await api.get('/notifications');
            setNotificaciones(response.data.notificaciones);
            setNoLeidas(response.data.noLeidas);
        } catch (error) {
            console.error('Error fetching notifications:', error);
        } finally {
            setLoading(false);
        }
    };

    const markAsRead = async () => {
        if (noLeidas === 0) return;
        
        try {
            await api.put('/notifications/read-all');
            setNoLeidas(0);
            setNotificaciones(notificaciones.map(n => ({ ...n, leida: true })));
        } catch (error) {
            console.error('Error marking as read:', error);
        }
    };

    const handleNotificationClick = (notificacion) => {
        // Aquí puedes navegar al post correspondiente
        console.log('Notificación clickeada:', notificacion);
        setShowPanel(false);
    };

    const getIcon = (tipo) => {
        switch(tipo) {
            case 'like': return <FaHeart color="#e74c3c" />;
            case 'comentario': return <FaComment color="#4A90E2" />;
            case 'mencion': return <FaAt color="#27ae60" />;
            default: return <FaInfoCircle color="#f39c12" />;
        }
    };

    if (!user) return null;

    return (
        <div style={{ position: 'relative' }}>
            <button
                onClick={() => {
                    setShowPanel(!showPanel);
                    if (!showPanel && noLeidas > 0) {
                        markAsRead();
                    }
                }}
                style={{
                    background: 'none',
                    border: 'none',
                    color: 'white',
                    fontSize: '20px',
                    cursor: 'pointer',
                    position: 'relative',
                    padding: '8px 12px'
                }}
            >
                <FaBell />
                {noLeidas > 0 && (
                    <span className="notification-count">
                        {noLeidas > 9 ? '9+' : noLeidas}
                    </span>
                )}
            </button>

            {showPanel && (
                <div className="notification-panel">
                    <div style={{
                        padding: '12px',
                        borderBottom: '1px solid #E8E8E0',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}>
                        <h4 style={{ margin: 0, color: '#0A2C3E' }}>
                            Notificaciones
                        </h4>
                        {notificaciones.length > 0 && (
                            <button
                                onClick={markAsRead}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    color: '#4A90E2',
                                    fontSize: '12px',
                                    cursor: 'pointer'
                                }}
                            >
                                Marcar todas como leídas
                            </button>
                        )}
                    </div>

                    <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                        {loading && notificaciones.length === 0 ? (
                            <div style={{ padding: '20px', textAlign: 'center', color: '#999' }}>
                                Cargando...
                            </div>
                        ) : notificaciones.length === 0 ? (
                            <div style={{ padding: '20px', textAlign: 'center', color: '#999' }}>
                                No tienes notificaciones
                            </div>
                        ) : (
                            notificaciones.map(notif => (
                                <div
                                    key={notif._id}
                                    className={`notification-item ${!notif.leida ? 'unread' : ''}`}
                                    onClick={() => handleNotificationClick(notif)}
                                >
                                    <div style={{ display: 'flex', gap: '12px' }}>
                                        <div style={{ fontSize: '18px', marginTop: '2px' }}>
                                            {getIcon(notif.tipo)}
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <p style={{ margin: '0 0 4px 0', fontSize: '13px' }}>
                                                {notif.mensaje}
                                            </p>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                <span className="notification-time">
                                                    {formatDistanceToNow(new Date(notif.fecha), { 
                                                        addSuffix: true,
                                                        locale: es 
                                                    })}
                                                </span>
                                                {notif.postId && (
                                                    <span style={{
                                                        fontSize: '10px',
                                                        color: '#4A90E2',
                                                        cursor: 'pointer'
                                                    }}>
                                                        Ver publicación
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default NotificationComponent;
