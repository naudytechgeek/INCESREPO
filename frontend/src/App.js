import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import api from './utils/api';
import Login from './components/Login';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Admin from './pages/Admin';
import DocumentList from './components/DocumentList';
import LoginReport from './components/LoginReport';
import Cintillo from './components/Cintillo';
import './styles/global.css';

function App() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        const savedUser = localStorage.getItem('user');
        
        if (token && savedUser) {
            setUser(JSON.parse(savedUser));
            verifyToken();
        }
        setLoading(false);
    }, []);

    const verifyToken = async () => {
        try {
            await api.get('/auth/verify');
        } catch (error) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            setUser(null);
        }
    };

    if (loading) {
        return <div style={{ textAlign: 'center', marginTop: '50px' }}>Cargando...</div>;
    }

    return (
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
            <Toaster position="top-right" />
            
            {/* Cintillo solo visible cuando NO hay usuario logueado (página de inicio) */}
            {!user && <Cintillo />}
            
            {!user ? (
                <Login setUser={setUser} />
            ) : (
                <>
                    <Navbar user={user} setUser={setUser} />
                    <Routes>
                        <Route path="/" element={<Home user={user} />} />
                        <Route path="/documentos" element={<DocumentList user={user} />} />
                        
                        {user.role === 'admin' && (
                            <>
                                <Route path="/admin" element={<Admin user={user} />} />
                                <Route path="/reportes" element={<LoginReport />} />
                            </>
                        )}
                        
                        <Route path="*" element={<Navigate to="/" />} />
                    </Routes>
                    
                    <div className="license-footer">
                        <p>
                            Este sistema está bajo licencia 
                            <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es" target="_blank" rel="noopener noreferrer">
                                Creative Commons BY-NC-SA 4.0
                            </a>
                        </p>
                    </div>
                </>
            )}
        </BrowserRouter>
    );
}

export default App;
