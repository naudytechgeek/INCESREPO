import React from 'react';
import { useLocation } from 'react-router-dom';

const CintilloInces = () => {
    const location = useLocation();
    
    // Solo mostrar en la página de inicio (ruta "/")
    if (location.pathname !== '/') return null;

    return (
        <div style={{
            backgroundColor: '#0A2C3E', // Azul oscuro institucional
            width: '100%',
            padding: '8px 0',
            borderBottom: '3px solid #CF142B', // Banda roja como la bandera
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
            <div style={{
                maxWidth: '1200px',
                margin: '0 auto',
                padding: '0 20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '15px'
            }}>
                {/* Logo y nombre completo */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '15px'
                }}>
                    {/* Logo SVG del INCES */}
                    <svg width="50" height="50" viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="25" cy="25" r="22" fill="#FFD700" stroke="#CF142B" strokeWidth="3"/>
                        <text x="25" y="35" fontFamily="Arial, sans-serif" fontSize="18" fontWeight="bold" fill="#0A2C3E" textAnchor="middle">I</text>
                    </svg>
                    
                    <div style={{
                        color: 'white',
                        lineHeight: '1.3'
                    }}>
                        <span style={{
                            fontSize: '16px',
                            fontWeight: 'bold',
                            display: 'block'
                        }}>
                            Instituto Nacional de Capacitación
                        </span>
                        <span style={{
                            fontSize: '14px',
                            display: 'block',
                            color: '#FFD700' // Dorado
                        }}>
                            y Educación Socialista (INCES)
                        </span>
                    </div>
                </div>

                {/* Cintillo con los colores de Venezuela */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px'
                }}>
                    {/* Bandera de Venezuela en franjas */}
                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        width: '60px',
                        height: '40px',
                        border: '1px solid white',
                        borderRadius: '4px',
                        overflow: 'hidden'
                    }}>
                        <div style={{ flex: 1, backgroundColor: '#FFD700' }}></div>
                        <div style={{ flex: 1, backgroundColor: '#00247D' }}></div>
                        <div style={{ flex: 1, backgroundColor: '#CF142B' }}></div>
                    </div>
                    
                    <div style={{
                        color: 'white',
                        fontSize: '12px',
                        borderLeft: '1px solid rgba(255,255,255,0.3)',
                        paddingLeft: '10px'
                    }}>
                        <div style={{ fontWeight: 'bold' }}>RIF: G-20009922-4</div>
                        <div style={{ fontSize: '11px', opacity: 0.9 }}>Av. Nueva Granada con calle Chile</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CintilloInces;
