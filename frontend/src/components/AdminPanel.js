import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { confirmAction, showSuccess, showError } from '../utils/sweetalert';
import { FaUserPlus, FaEdit, FaTrash, FaFilePdf } from 'react-icons/fa';

// Componente Modal reutilizable
const Modal = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000
        }} onClick={onClose}>
            <div style={{
                backgroundColor: 'white',
                padding: '20px',
                borderRadius: '8px',
                maxWidth: '500px',
                width: '90%',
                maxHeight: '90vh',
                overflowY: 'auto'
            }} onClick={(e) => e.stopPropagation()}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <h3 style={{ color: 'var(--azul-oscuro)', margin: 0 }}>{title}</h3>
                    <button onClick={onClose} style={{
                        background: 'none',
                        border: 'none',
                        fontSize: '24px',
                        cursor: 'pointer',
                        color: '#666'
                    }}>×</button>
                </div>
                {children}
            </div>
        </div>
    );
};

const AdminPanel = ({ user }) => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    // Estados para modales
    const [showUserModal, setShowUserModal] = useState(false);
    const [showDocumentModal, setShowDocumentModal] = useState(false);
    const [editingUser, setEditingUser] = useState(null);

    // Formulario de usuario
    const [userForm, setUserForm] = useState({
        email: '',
        password: '',
        nombre: '',
        role: 'user',
        cargo: '',
        departamento: ''
    });

    // Formulario de documento
    const [documentForm, setDocumentForm] = useState({
        titulo: '',
        tipo: 'memorandum',
        destinatarioId: '',
        contenido: ''
    });

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const response = await api.get('/users');
            setUsers(response.data);
        } catch (error) {
            console.error(error);
            showError('Error', 'No se pudieron cargar los usuarios');
        } finally {
            setLoading(false);
        }
    };

    // Abrir modal para crear usuario
    const handleOpenCreateUser = () => {
        setEditingUser(null);
        setUserForm({
            email: '',
            password: '',
            nombre: '',
            role: 'user',
            cargo: '',
            departamento: ''
        });
        setShowUserModal(true);
    };

    // Abrir modal para editar usuario
    const handleOpenEditUser = (user) => {
        setEditingUser(user);
        setUserForm({
            email: user.email,
            password: '',
            nombre: user.nombre,
            role: user.role,
            cargo: user.cargo || '',
            departamento: user.departamento || ''
        });
        setShowUserModal(true);
    };

    // Cerrar modal de usuario
    const handleCloseUserModal = () => {
        setShowUserModal(false);
        setEditingUser(null);
        setUserForm({
            email: '',
            password: '',
            nombre: '',
            role: 'user',
            cargo: '',
            departamento: ''
        });
    };

    // Enviar formulario de usuario
    const handleUserSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingUser) {
                await api.put(`/users/${editingUser._id}`, userForm);
                showSuccess('Usuario actualizado', 'Los datos se han guardado correctamente');
            } else {
                await api.post('/users', userForm);
                showSuccess('Usuario creado', 'El nuevo usuario ha sido agregado');
            }
            handleCloseUserModal();
            fetchUsers();
        } catch (error) {
            console.error(error);
            showError('Error', 'No se pudo guardar el usuario');
        }
    };

    // Eliminar usuario
    const handleDeleteUser = async (userId) => {
        const confirmed = await confirmAction('Eliminar usuario', '¿Estás seguro? Esta acción no se puede deshacer.');
        if (!confirmed) return;

        try {
            await api.delete(`/users/${userId}`);
            showSuccess('Usuario eliminado', 'El usuario ha sido removido');
            fetchUsers();
        } catch (error) {
            console.error(error);
            showError('Error', 'No se pudo eliminar el usuario');
        }
    };

    // Abrir modal de documento
    const handleOpenDocumentModal = () => {
        setDocumentForm({
            titulo: '',
            tipo: 'memorandum',
            destinatarioId: '',
            contenido: ''
        });
        setShowDocumentModal(true);
    };

    // Cerrar modal de documento
    const handleCloseDocumentModal = () => {
        setShowDocumentModal(false);
    };

    // Enviar documento
    const handleDocumentSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/documents', documentForm);
            showSuccess('Documento enviado', 'El documento se ha generado y enviado correctamente');
            handleCloseDocumentModal();
        } catch (error) {
            console.error(error);
            showError('Error', 'No se pudo enviar el documento');
        }
    };

    if (loading) return <div className="container">Cargando...</div>;

    return (
        <div className="container">
            <div className="admin-panel">
                <h2 style={{ color: 'var(--azul-oscuro)', marginBottom: '20px' }}>
                    Panel de Administración
                </h2>

                {/* User Management */}
                <div className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                        <h3>Gestión de Usuarios</h3>
                        <button 
                            className="btn btn-success"
                            onClick={handleOpenCreateUser}
                        >
                            <FaUserPlus style={{ marginRight: '5px' }} />
                            Nuevo Usuario
                        </button>
                    </div>

                    <table className="user-table">
                        <thead>
                            <tr>
                                <th>Nombre</th>
                                <th>Email</th>
                                <th>Rol</th>
                                <th>Cargo</th>
                                <th>Departamento</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(u => (
                                <tr key={u._id}>
                                    <td>{u.nombre}</td>
                                    <td>{u.email}</td>
                                    <td>{u.role === 'admin' ? 'Administrador' : 'Usuario'}</td>
                                    <td>{u.cargo || '-'}</td>
                                    <td>{u.departamento || '-'}</td>
                                    <td>
                                        <button 
                                            className="btn btn-success"
                                            style={{ marginRight: '5px' }}
                                            onClick={() => handleOpenEditUser(u)}
                                        >
                                            <FaEdit />
                                        </button>
                                        {u.email !== 'admin@inces.gob.ve' && (
                                            <button 
                                                className="btn btn-danger"
                                                onClick={() => handleDeleteUser(u._id)}
                                            >
                                                <FaTrash />
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Document Creation Section */}
                <div className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                        <h3>Documentos</h3>
                        <button 
                            className="btn btn-success"
                            onClick={handleOpenDocumentModal}
                        >
                            <FaFilePdf style={{ marginRight: '5px' }} />
                            Enviar nuevo documento
                        </button>
                    </div>
                    <p style={{ color: '#666' }}>
                        Aquí puedes enviar memorandum, amonestaciones o informes a los empleados.
                    </p>
                </div>
            </div>

            {/* MODAL DE USUARIO */}
            <Modal isOpen={showUserModal} onClose={handleCloseUserModal} title={editingUser ? 'Editar Usuario' : 'Nuevo Usuario'}>
                <form onSubmit={handleUserSubmit}>
                    <div className="form-group">
                        <label>Nombre completo</label>
                        <input
                            type="text"
                            className="form-control"
                            value={userForm.nombre}
                            onChange={(e) => setUserForm({...userForm, nombre: e.target.value})}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            className="form-control"
                            value={userForm.email}
                            onChange={(e) => setUserForm({...userForm, email: e.target.value})}
                            required
                        />
                    </div>

                    {!editingUser && (
                        <div className="form-group">
                            <label>Contraseña</label>
                            <input
                                type="password"
                                className="form-control"
                                value={userForm.password}
                                onChange={(e) => setUserForm({...userForm, password: e.target.value})}
                                required={!editingUser}
                            />
                        </div>
                    )}

                    <div className="form-group">
                        <label>Rol</label>
                        <select
                            className="form-control"
                            value={userForm.role}
                            onChange={(e) => setUserForm({...userForm, role: e.target.value})}
                        >
                            <option value="user">Usuario</option>
                            <option value="admin">Administrador</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Cargo</label>
                        <input
                            type="text"
                            className="form-control"
                            value={userForm.cargo}
                            onChange={(e) => setUserForm({...userForm, cargo: e.target.value})}
                        />
                    </div>

                    <div className="form-group">
                        <label>Departamento</label>
                        <input
                            type="text"
                            className="form-control"
                            value={userForm.departamento}
                            onChange={(e) => setUserForm({...userForm, departamento: e.target.value})}
                        />
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
                        <button type="button" className="btn" onClick={handleCloseUserModal}>
                            Cancelar
                        </button>
                        <button type="submit" className="btn btn-success">
                            {editingUser ? 'Actualizar' : 'Crear'}
                        </button>
                    </div>
                </form>
            </Modal>

            {/* MODAL DE DOCUMENTO */}
            <Modal isOpen={showDocumentModal} onClose={handleCloseDocumentModal} title="Enviar Documento">
                <form onSubmit={handleDocumentSubmit}>
                    <div className="form-group">
                        <label>Título</label>
                        <input
                            type="text"
                            className="form-control"
                            value={documentForm.titulo}
                            onChange={(e) => setDocumentForm({...documentForm, titulo: e.target.value})}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Tipo de documento</label>
                        <select
                            className="form-control"
                            value={documentForm.tipo}
                            onChange={(e) => setDocumentForm({...documentForm, tipo: e.target.value})}
                            required
                        >
                            <option value="memorandum">Memorandum</option>
                            <option value="amonestacion">Amonestación</option>
                            <option value="informe">Informe</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Destinatario</label>
                        <select
                            className="form-control"
                            value={documentForm.destinatarioId}
                            onChange={(e) => setDocumentForm({...documentForm, destinatarioId: e.target.value})}
                            required
                        >
                            <option value="">Seleccionar destinatario</option>
                            {users.map(u => (
                                <option key={u._id} value={u._id}>
                                    {u.nombre} ({u.email})
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Contenido</label>
                        <textarea
                            className="form-control"
                            rows="6"
                            value={documentForm.contenido}
                            onChange={(e) => setDocumentForm({...documentForm, contenido: e.target.value})}
                            required
                        />
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
                        <button type="button" className="btn" onClick={handleCloseDocumentModal}>
                            Cancelar
                        </button>
                        <button type="submit" className="btn btn-success">
                            Generar y Enviar PDF
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default AdminPanel;