import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { confirmAction, showSuccess, showError } from '../utils/sweetalert';
import { FaHeart, FaRegHeart, FaComment, FaTrash, FaSmile } from 'react-icons/fa';
import Picker from 'emoji-picker-react';
import CreatePost from './CreatePost';

const Feed = ({ user }) => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [commentText, setCommentText] = useState({});
    const [showComments, setShowComments] = useState({});
    const [showEmojiPicker, setShowEmojiPicker] = useState({});
    const [activeCommentPost, setActiveCommentPost] = useState(null);

    useEffect(() => {
        fetchPosts();
    }, []);

    const fetchPosts = async () => {
        try {
            const response = await api.get('/posts');
            setPosts(response.data);
        } catch (error) {
            console.error(error);
            showError('Error', 'No se pudieron cargar las publicaciones');
        } finally {
            setLoading(false);
        }
    };

    const handleLike = async (postId) => {
        try {
            const response = await api.post(`/posts/${postId}/like`);
            setPosts(posts.map(post => {
                if (post._id === postId) {
                    return { ...post, likes: response.data.likes };
                }
                return post;
            }));
        } catch (error) {
            console.error(error);
            showError('Error', 'No se pudo procesar el like');
        }
    };

    const userLiked = (post) => {
        return post.likes?.some(like => like._id === user.id || like === user.id);
    };

    const handleCommentChange = (postId, value) => {
        setCommentText({ ...commentText, [postId]: value });
    };

    const toggleComments = (postId) => {
        setShowComments({ ...showComments, [postId]: !showComments[postId] });
    };

    const toggleEmojiPicker = (postId) => {
        setShowEmojiPicker({ ...showEmojiPicker, [postId]: !showEmojiPicker[postId] });
        setActiveCommentPost(postId);
    };

    const onEmojiClick = (emojiObject, postId) => {
        const currentText = commentText[postId] || '';
        const newText = currentText + emojiObject.emoji;
        setCommentText({ ...commentText, [postId]: newText });
        setShowEmojiPicker({ ...showEmojiPicker, [postId]: false });
    };

    const handleAddComment = async (postId) => {
        const texto = commentText[postId];
        if (!texto || texto.trim() === '') {
            showError('Error', 'El comentario no puede estar vacío');
            return;
        }

        try {
            const response = await api.post(`/posts/${postId}/comentarios`, {
                contenido: texto.trim()
            });
            
            setPosts(posts.map(post => {
                if (post._id === postId) {
                    return { 
                        ...post, 
                        comentarios: [...post.comentarios, response.data.comentario] 
                    };
                }
                return post;
            }));
            
            setCommentText({ ...commentText, [postId]: '' });
            showSuccess('Comentario agregado');
            
        } catch (error) {
            console.error(error);
            showError('Error', 'No se pudo agregar el comentario');
        }
    };

    const handleDeleteComment = async (postId, commentId) => {
        const confirmed = await confirmAction('Eliminar comentario', '¿Estás seguro de eliminar este comentario?');
        if (!confirmed) return;

        try {
            await api.delete(`/posts/${postId}/comentarios/${commentId}`);
            setPosts(posts.map(post => {
                if (post._id === postId) {
                    return {
                        ...post,
                        comentarios: post.comentarios.filter(c => c._id !== commentId)
                    };
                }
                return post;
            }));
            showSuccess('Comentario eliminado');
        } catch (error) {
            console.error(error);
            showError('Error', 'No se pudo eliminar el comentario');
        }
    };

    const handleDeletePost = async (postId) => {
        const confirmed = await confirmAction('Eliminar publicación', '¿Estás seguro de eliminar esta publicación?');
        if (!confirmed) return;

        try {
            await api.delete(`/posts/${postId}`);
            showSuccess('Publicación eliminada');
            fetchPosts();
        } catch (error) {
            console.error(error);
            showError('Error', 'No se pudo eliminar la publicación');
        }
    };

    if (loading) return <div className="container">Cargando...</div>;

    return (
        <div className="container">
            <CreatePost user={user} onPostCreated={fetchPosts} />
            
            <div className="feed-container">
                {posts.length === 0 ? (
                    <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
                        <p>No hay publicaciones aún</p>
                    </div>
                ) : (
                    posts.map(post => (
                        <div key={post._id} className="card">
                            <div className="post-header">
                                <div>
                                    <span className="post-author">{post.autor?.nombre}</span>
                                    <span className="post-date" style={{ marginLeft: '10px' }}>
                                        {format(new Date(post.fecha), "d 'de' MMMM 'de' yyyy, HH:mm", { locale: es })}
                                    </span>
                                </div>
                                
                                {user?.role === 'admin' && (
                                    <button 
                                        className="btn btn-danger"
                                        onClick={() => handleDeletePost(post._id)}
                                    >
                                        <FaTrash />
                                    </button>
                                )}
                            </div>
                            
                            <h3>{post.titulo}</h3>
                            <p>{post.contenido}</p>
                            
                            {post.imagen && (
                                <img 
                                    src={`http://localhost:5000${post.imagen}`} 
                                    alt={post.titulo}
                                    className="post-image"
                                />
                            )}
                            
                            <div style={{ 
                                display: 'flex', 
                                gap: '20px', 
                                marginTop: '15px',
                                paddingTop: '10px',
                                borderTop: '1px solid #E8E8E0'
                            }}>
                                <button 
                                    onClick={() => handleLike(post._id)}
                                    style={{
                                        background: 'none',
                                        border: 'none',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '5px',
                                        cursor: 'pointer',
                                        color: userLiked(post) ? '#e74c3c' : '#666'
                                    }}
                                >
                                    {userLiked(post) ? <FaHeart color="#e74c3c" /> : <FaRegHeart />}
                                    <span>{post.likes?.length || 0} {post.likes?.length === 1 ? 'like' : 'likes'}</span>
                                </button>
                                
                                <button 
                                    onClick={() => toggleComments(post._id)}
                                    style={{
                                        background: 'none',
                                        border: 'none',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '5px',
                                        cursor: 'pointer',
                                        color: '#666'
                                    }}
                                >
                                    <FaComment />
                                    <span>{post.comentarios?.length || 0} comentarios</span>
                                </button>
                            </div>
                            
                            {showComments[post._id] && (
                                <div style={{ 
                                    marginTop: '15px',
                                    paddingTop: '10px',
                                    borderTop: '1px dashed #E8E8E0'
                                }}>
                                    {post.comentarios?.length > 0 ? (
                                        <div style={{ marginBottom: '15px', maxHeight: '300px', overflowY: 'auto' }}>
                                            {post.comentarios.map(comentario => (
                                                <div key={comentario._id} style={{
                                                    display: 'flex',
                                                    justifyContent: 'space-between',
                                                    alignItems: 'flex-start',
                                                    marginBottom: '10px',
                                                    padding: '8px',
                                                    backgroundColor: '#F9F9F9',
                                                    borderRadius: '4px'
                                                }}>
                                                    <div>
                                                        <strong style={{ color: '#0A2C3E' }}>
                                                            {comentario.usuario?.nombre}:
                                                        </strong>
                                                        <p style={{ margin: '2px 0 0 0', fontSize: '14px' }}>
                                                            {comentario.contenido}
                                                        </p>
                                                        <small style={{ color: '#999', fontSize: '10px' }}>
                                                            {format(new Date(comentario.fecha), "dd/MM/yyyy HH:mm")}
                                                        </small>
                                                    </div>
                                                    
                                                    {(user?.role === 'admin' || comentario.usuario?._id === user?.id) && (
                                                        <button 
                                                            onClick={() => handleDeleteComment(post._id, comentario._id)}
                                                            style={{
                                                                background: 'none',
                                                                border: 'none',
                                                                color: '#999',
                                                                cursor: 'pointer',
                                                                padding: '2px'
                                                            }}
                                                        >
                                                            <FaTrash size={12} />
                                                        </button>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <p style={{ color: '#999', fontSize: '13px', marginBottom: '15px' }}>
                                            No hay comentarios aún. ¡Sé el primero en comentar!
                                        </p>
                                    )}
                                    
                                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                        <div style={{ flex: 1, position: 'relative' }}>
                                            <input
                                                type="text"
                                                placeholder="Escribe un comentario... 🎉"
                                                value={commentText[post._id] || ''}
                                                onChange={(e) => handleCommentChange(post._id, e.target.value)}
                                                style={{
                                                    width: '100%',
                                                    padding: '8px',
                                                    border: '1px solid #E8E8E0',
                                                    borderRadius: '4px',
                                                    fontSize: '13px'
                                                }}
                                            />
                                            {showEmojiPicker[post._id] && (
                                                <div style={{ position: 'absolute', bottom: '100%', left: '0', zIndex: 1000 }}>
                                                    <Picker onEmojiClick={(emoji) => onEmojiClick(emoji, post._id)} />
                                                </div>
                                            )}
                                        </div>
                                        <button
                                            onClick={() => toggleEmojiPicker(post._id)}
                                            style={{
                                                background: 'none',
                                                border: 'none',
                                                fontSize: '20px',
                                                cursor: 'pointer',
                                                padding: '8px'
                                            }}
                                        >
                                            <FaSmile color="#FFD700" />
                                        </button>
                                        <button
                                            onClick={() => handleAddComment(post._id)}
                                            className="btn btn-primary"
                                            style={{ padding: '8px 15px' }}
                                        >
                                            Comentar
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Feed;
