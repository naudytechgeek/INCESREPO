import React, { useState, useEffect } from 'react';

const Cintillo = () => {
    const [visible, setVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            
            if (currentScrollY > lastScrollY && currentScrollY > 50) {
                // Scrolling down - ocultar cintillo
                setVisible(false);
            } else {
                // Scrolling up - mostrar cintillo
                setVisible(true);
            }
            
            setLastScrollY(currentScrollY);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        
        return () => window.removeEventListener('scroll', handleScroll);
    }, [lastScrollY]);

    return (
        <div 
            className="cintillo-container"
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                height: '80px',
                backgroundColor: '#0A2C3E',
                color: 'white',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '0 30px',
                zIndex: 1001,
                transform: visible ? 'translateY(0)' : 'translateY(-100%)',
                transition: 'transform 0.3s ease-in-out',
                boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
                borderBottom: '3px solid #CF142B'
            }}
        >
            {/* Logo izquierdo */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <img 
                    src="/logo-inces.svg" 
                    alt="INCES" 
                    style={{ height: '50px', width: 'auto' }}
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://www.inces.gob.ve/wp-content/uploads/2021/03/logo-inces.png';
                    }}
                />
                <div>
                    <h1 style={{ 
                        margin: 0, 
                        fontSize: '20px', 
                        fontWeight: 'bold',
                        color: 'white',
                        lineHeight: 1.2
                    }}>
                        Instituto Nacional de Capacitación
                    </h1>
                    <h2 style={{ 
                        margin: 0, 
                        fontSize: '14px', 
                        fontWeight: 'normal',
                        color: '#FFD700',
                        lineHeight: 1.2
                    }}>
                        y Educación Socialista
                    </h2>
                </div>
            </div>

            {/* Texto central - lema */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '20px'
            }}>
                <span style={{
                    fontSize: '14px',
                    color: '#FFD700',
                    fontStyle: 'italic'
                }}>
                    "Formando para el Trabajo Liberador"
                </span>
            </div>

            {/* Fecha y bandera (como en el sitio original) */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '15px'
            }}>
                <span style={{ fontSize: '13px', color: 'white' }}>
                    {new Date().toLocaleDateString('es-ES', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                    }).replace(/^\w/, c => c.toUpperCase())}
                </span>
                <span style={{ fontSize: '24px' }}>🇻🇪</span>
            </div>
        </div>
    );
};

export default Cintillo;
