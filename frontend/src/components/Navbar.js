import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import NotificationComponent from './NotificationComponent';
import { FaSignOutAlt, FaUser, FaNewspaper, FaFileAlt, FaUsers, FaChartBar } from 'react-icons/fa';
import toast from 'react-hot-toast';

const Navbar = ({ user, setUser }) => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        toast.success('Sesi�n cerrada');
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="navbar-logo">
                {/* LOGO LOCAL EN NAVBAR */}
                <img 
                    src="/logo-inces.svg" 
                    alt="INCES" 
                    style={{ height: '40px' }}
                />
                <span style={{ fontSize: '18px', fontWeight: 'bold' }}></span>
            </div>

            <ul className="navbar-links">
                <li>
                    <Link to="/">
                        <FaNewspaper style={{ marginRight: '5px' }} />
                        Noticias
                    </Link>
                </li>
                <li>
                    <Link to="/documentos">
                        <FaFileAlt style={{ marginRight: '5px' }} />
                        Documentos
                    </Link>
                </li>
                
                {user?.role === 'admin' && (
                    <>
                        <li>
                            <Link to="/admin">
                                <FaUsers style={{ marginRight: '5px' }} />
                                Admin
                            </Link>
                        </li>
                        <li>
                            <Link to="/reportes">
                                <FaChartBar style={{ marginRight: '5px' }} />
                                Reportes
                            </Link>
                        </li>
                    </>
                )}
                
                <li><NotificationComponent user={user} /></li>

    
                
                <li>
                    <button 
                        onClick={handleLogout}
                        style={{
                            background: 'none',
                            border: 'none',
                            color: 'white',
                            cursor: 'pointer',
                            padding: '8px 16px'
                        }}
                    >
                        <FaSignOutAlt style={{ marginRight: '5px' }} />
                        Salir
                    </button>
                </li>
            </ul>
        </nav>
    );
};

export default Navbar;

