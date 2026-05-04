import React, { useState } from 'react';
import api from '../utils/api';
import { showSuccess, showError } from '../utils/sweetalert';

const CreatePost = ({ user, onPostCreated }) => {
    const [titulo, setTitulo] = useState('');
    const [contenido, setContenido] = useState('');
    const [imagen, setImagen] = useState(null);
    const [preview, setPreview] = useState('');
    const [loading, setLoading] = useState(false);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImagen(file);
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData();
        formData.append('titulo', titulo);
        formData.append('contenido', contenido);
        if (imagen) {
            formData.append('imagen', imagen);
        }

        try {
            await api.post('/posts', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            
            showSuccess('Publicación creada', 'La publicación se ha creado correctamente.');
            setTitulo('');
            setContenido('');
            setImagen(null);
            setPreview('');
            onPostCreated();
        } catch (error) {
            console.error(error);
            showError('Error', 'No se pudo crear la publicación');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card" style={{ marginBottom: '30px' }}>
            <h3>Crear nueva publicación</h3>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Título</label>
                    <input
                        type="text"
                        className="form-control"
                        value={titulo}
                        onChange={(e) => setTitulo(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Contenido</label>
                    <textarea
                        className="form-control"
                        rows="4"
                        value={contenido}
                        onChange={(e) => setContenido(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Imagen (opcional)</label>
                    <input
                        type="file"
                        className="form-control"
                        onChange={handleImageChange}
                        accept="image/*"
                    />
                    {preview && (
                        <div style={{ marginTop: '10px' }}>
                            <img 
                                src={preview} 
                                alt="Vista previa" 
                                style={{ maxWidth: '200px', maxHeight: '200px' }}
                            />
                        </div>
                    )}
                </div>

                <button 
                    type="submit" 
                    className="btn btn-primary"
                    disabled={loading}
                >
                    {loading ? 'Publicando...' : 'Publicar'}
                </button>
            </form>
        </div>
    );
};

export default CreatePost;