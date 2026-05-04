import React from 'react';

const LicenseFooter = () => {
    return (
        <div style={{
            marginTop: '40px',
            padding: '20px',
            backgroundColor: '#E8E8E0',
            textAlign: 'center',
            fontSize: '12px',
            color: '#666',
            borderRadius: '8px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '10px'
        }}>
            {/* Ícono de Creative Commons */}
            <svg 
                width="80" 
                height="30" 
                viewBox="0 0 80 30" 
                xmlns="http://www.w3.org/2000/svg"
                style={{ marginBottom: '5px' }}
            >
                {/* Círculo CC */}
                <circle cx="15" cy="15" r="12" fill="none" stroke="#666" strokeWidth="1.5"/>
                <circle cx="65" cy="15" r="12" fill="none" stroke="#666" strokeWidth="1.5"/>
                
                {/* Letras CC */}
                <text x="9" y="20" fontFamily="Arial, sans-serif" fontSize="12" fill="#666" fontWeight="bold">CC</text>
                
                {/* BY */}
                <text x="30" y="20" fontFamily="Arial, sans-serif" fontSize="12" fill="#666" fontWeight="bold">BY</text>
                
                {/* NC */}
                <text x="42" y="20" fontFamily="Arial, sans-serif" fontSize="12" fill="#666" fontWeight="bold">NC</text>
                
                {/* SA */}
                <text x="56" y="20" fontFamily="Arial, sans-serif" fontSize="12" fill="#666" fontWeight="bold">SA</text>
            </svg>

            <div>
                <p style={{ margin: '0 0 5px 0', fontWeight: 'bold' }}>
                    Atribución/Reconocimiento-NoComercial-CompartirIgual 4.0 Internacional
                </p>
                <p style={{ margin: 0 }}>
                    <a 
                        href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        style={{ color: '#0A2C3E', textDecoration: 'none' }}
                    >
                        CC BY-NC-SA 4.0
                    </a>
                    {' '}· Puedes compartir y adaptar este material siempre que:
                </p>
                <ul style={{ 
                    listStyle: 'none', 
                    padding: 0, 
                    margin: '10px 0 0 0',
                    fontSize: '11px'
                }}>
                    <li>✓ Reconozcas la autoría (Atribución)</li>
                    <li>✓ No lo uses comercialmente (NoComercial)</li>
                    <li>✓ Compartir bajo la misma licencia (CompartirIgual)</li>
                </ul>
            </div>
        </div>
    );
};

export default LicenseFooter;