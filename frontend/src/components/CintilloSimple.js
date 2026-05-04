import React from 'react';

const CintilloSimple = () => {
    return (
        <div style={{
            backgroundColor: '#ffffff',
            borderBottom: '3px solid #029fb2',
            padding: '8px 0',
            width: '100%',
            boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
        }}>
            <div style={{
                maxWidth: '1200px',
                margin: '0 auto',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '0 20px'
            }}>
                <a href="https://inces.gob.ve" target="_blank" rel="noopener noreferrer" style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '15px',
                    textDecoration: 'none',
                    color: 'inherit'
                }}>
                    <img 
                        src="/logo-inces.svg" 
                        alt="INCES" 
                        style={{
                            height: '60px',
                            width: 'auto',
                            maxWidth: '100%',
                            verticalAlign: 'middle',
                            border: 'none'
                        }}
                    />
                    <span style={{
                        color: '#029fb2',
                        fontSize: '24px',
                        fontWeight: 'bold',
                        fontFamily: 'Roboto, sans-serif',
                        lineHeight: '1.2'
                    }}>
                        INCES
                    </span>
                </a>
            </div>
        </div>
    );
};

export default CintilloSimple;
