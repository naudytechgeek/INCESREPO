import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { showError } from '../utils/sweetalert';

const Login = ({ setUser }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    // Obtener fecha actual formateada
    const getCurrentDate = () => {
        const days = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
        const months = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
        
        const today = new Date();
        const dayName = days[today.getDay()];
        const day = today.getDate();
        const month = months[today.getMonth()];
        const year = today.getFullYear();
        
        return `${dayName}, ${day} de ${month} de ${year}`;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await axios.post('http://localhost:5000/api/auth/login', {
                email: email.trim(),
                password: password.trim()
            }, {
                headers: { 'Content-Type': 'application/json' }
            });

            const { token, user } = response.data;
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(user));
            setUser(user);
            navigate('/');
        } catch (err) {
            if (err.response?.status === 401) {
                showError('Error de autenticación', 'Email o contraseña incorrectos');
            } else if (!err.response) {
                showError('Error de conexión', 'No se pudo conectar con el servidor');
            } else {
                showError('Error', err.response?.data?.message || 'Ocurrió un error');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            position: 'relative',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '100vh',
            fontFamily: 'Segoe UI, Roboto, sans-serif',
            overflow: 'hidden'
        }}>
            {/* VIDEO DE FONDO */}
            <video
                autoPlay
                loop
                muted
                playsInline
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    zIndex: 0
                }}
            >
                <source src="/videos/Inces_clip.mp4" type="video/mp4" />
                {/* Fallback: si el video no carga, muestra una imagen de respaldo */}
                Tu navegador no soporta videos HTML5.
            </video>

            {/* Overlay oscuro semitransparente para mejorar legibilidad */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: 'rgba(0, 0, 0, 0.6)',
                zIndex: 1
            }} />

            {/* Contenido del login */}
            <div style={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                padding: '30px',
                borderRadius: '16px',
                boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
                width: '100%',
                maxWidth: '380px',
                zIndex: 2,
                position: 'relative',
                backdropFilter: 'blur(5px)',
                animation: 'fadeIn 0.5s ease-in-out'
            }}>
                {/* Fecha estilo INCES */}
                <div style={{
                    textAlign: 'center',
                    marginBottom: '20px',
                    padding: '8px',
                    backgroundColor: '#f8f8f8',
                    borderRadius: '20px',
                    fontSize: '13px',
                    color: '#0A2C3E',
                    border: '1px solid #E8E8E0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px'
                }}>
                    <span role="img" aria-label="Venezuela">🇻🇪</span>
                    <span>{getCurrentDate()}</span>
                    <span role="img" aria-label="Venezuela">🇻🇪</span>
                </div>

                {/* Logo y título */}
                <div style={{ textAlign: 'center', marginBottom: '25px' }}>
                    <div style={{
                        width: '80px',
                        height: '80px',
                        margin: '0 auto 15px',
                        backgroundColor: '#0A2C3E',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '3px solid #FFD700'
                    }}>
                        <span style={{ color: 'white', fontSize: '32px', fontWeight: 'bold' }}>I</span>
                    </div>
                    <h1 style={{ color: '#0A2C3E', marginBottom: '5px', fontSize: '24px' }}>
                        Instituto Nacional de Capacitación
                    </h1>
                    <h2 style={{ color: '#1E4A5F', fontSize: '16px', fontWeight: 'normal' }}>
                        y Educación Socialista (INCES)
                    </h2>
                    <p style={{ color: '#CF142B', fontSize: '14px', marginTop: '5px', fontWeight: '600' }}>
                        Sistema Interno
                    </p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '16px' }}>
                        <label style={{
                            display: 'block',
                            marginBottom: '6px',
                            color: '#0A2C3E',
                            fontWeight: '600',
                            fontSize: '13px'
                        }}>
                            Email institucional
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '12px',
                                border: '2px solid #E8E8E0',
                                borderRadius: '8px',
                                fontSize: '13px',
                                transition: 'border-color 0.3s'
                            }}
                            onFocus={(e) => e.target.style.borderColor = '#0A2C3E'}
                            onBlur={(e) => e.target.style.borderColor = '#E8E8E0'}
                            required
                            placeholder="admin@inces.gob.ve"
                        />
                    </div>

                    <div style={{ marginBottom: '20px' }}>
                        <label style={{
                            display: 'block',
                            marginBottom: '6px',
                            color: '#0A2C3E',
                            fontWeight: '600',
                            fontSize: '13px'
                        }}>
                            Contraseña
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '12px',
                                border: '2px solid #E8E8E0',
                                borderRadius: '8px',
                                fontSize: '13px',
                                transition: 'border-color 0.3s'
                            }}
                            onFocus={(e) => e.target.style.borderColor = '#0A2C3E'}
                            onBlur={(e) => e.target.style.borderColor = '#E8E8E0'}
                            required
                            placeholder="••••••••"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            width: '100%',
                            padding: '14px',
                            backgroundColor: loading ? '#6c8c9c' : '#0A2C3E',
                            color: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            fontSize: '16px',
                            fontWeight: '600',
                            cursor: loading ? 'wait' : 'pointer',
                            transition: 'background-color 0.3s',
                            marginBottom: '20px'
                        }}
                        onMouseEnter={(e) => !loading && (e.target.style.backgroundColor = '#1E4A5F')}
                        onMouseLeave={(e) => !loading && (e.target.style.backgroundColor = '#0A2C3E')}
                    >
                        {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
                    </button>
                </form>

                {/* Redes sociales */}
                <div style={{
                    borderTop: '1px solid #E8E8E0',
                    paddingTop: '20px',
                    marginTop: '10px',
                    textAlign: 'center'
                }}>
                    <p style={{ fontSize: '12px', color: '#666', marginBottom: '12px' }}>
                        Síguenos en:
                    </p>
                    <div style={{
                        display: 'flex',
                        justifyContent: 'center',
                        gap: '15px'
                    }}>
                        <a href="https://www.facebook.com/incesvzla" target="_blank" rel="noopener noreferrer" style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '50%',
                            backgroundColor: '#1877F2',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            textDecoration: 'none',
                            transition: 'transform 0.2s'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                        >
                            f
                        </a>
                        <a href="https://www.youtube.com/@inces_ve" target="_blank" rel="noopener noreferrer" style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '50%',
                            backgroundColor: '#FF0000',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            textDecoration: 'none',
                            transition: 'transform 0.2s'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                        >
                            ▶
                        </a>
                        <a href="https://www.instagram.com/inces__ve/" target="_blank" rel="noopener noreferrer" style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '50%',
                            background: 'radial-gradient(circle at 30% 30%, #fdf497, #fd5949, #d6249f, #285AEB)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            textDecoration: 'none',
                            transition: 'transform 0.2s'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                        >
                            📷
                        </a>
                        <a href="https://web.telegram.org/a/#1001459128072" target="_blank" rel="noopener noreferrer" style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '50%',
                            backgroundColor: '#0088cc',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            textDecoration: 'none',
                            transition: 'transform 0.2s'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                        >
                            📱
                        </a>
                    </div>
                </div>


                {/* Footer con licencia */}
                <div style={{
                    marginTop: '20px',
                    textAlign: 'center',
                    fontSize: '10px',
                    color: '#999'
                }}>
                    <p>Instituto Nacional de Capacitación y Educación Socialista</p>
                    <p>Rif: G-20009922-4</p>
                    <p>Av. Nueva Granada con calle Chile, Edificio Inces. Caracas.</p>
                </div>
            </div>

            {/* Animación CSS */}
            <style>
                {`
                    @keyframes fadeIn {
                        from {
                            opacity: 0;
                            transform: translateY(-20px);
                        }
                        to {
                            opacity: 1;
                            transform: translateY(0);
                        }
                    }
                `}
            </style>
        </div>
    );
};

export default Login;
