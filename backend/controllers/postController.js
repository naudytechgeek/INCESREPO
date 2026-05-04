const Post = require('../models/Post');
const Notification = require('../models/Notification');

// ========== FUNCIONES DE NOTIFICACIÓN ==========
const getNotifications = async (req, res) => {
    try {
        const notificaciones = await Notification.find({ usuario: req.user.id })
            .populate('usuarioOrigen', 'nombre email')
            .populate('postId', 'titulo')
            .sort({ fecha: -1 })
            .limit(50);
        
        const noLeidas = await Notification.countDocuments({ usuario: req.user.id, leida: false });
        
        res.json({ notificaciones, noLeidas });
    } catch (error) {
        console.error('Error en getNotifications:', error);
        res.status(500).json({ message: 'Error al obtener notificaciones' });
    }
};

const markNotificationsAsRead = async (req, res) => {
    try {
        await Notification.updateMany({ usuario: req.user.id, leida: false }, { leida: true });
        res.json({ message: 'Notificaciones marcadas como leídas' });
    } catch (error) {
        console.error('Error en markNotificationsAsRead:', error);
        res.status(500).json({ message: 'Error al actualizar notificaciones' });
    }
};

// ========== FUNCIONES DE POSTS ==========
const getPosts = async (req, res) => {
    try {
        const posts = await Post.find()
            .populate('autor', 'nombre email')
            .populate('likes', 'nombre email')
            .populate('comentarios.usuario', 'nombre email')
            .sort({ fecha: -1 });
        res.json(posts);
    } catch (error) {
        console.error('Error en getPosts:', error);
        res.status(500).json({ message: 'Error al obtener publicaciones' });
    }
};

const createPost = async (req, res) => {
    try {
        const { titulo, contenido } = req.body;
        
        if (!titulo || !contenido) {
            return res.status(400).json({ message: 'Título y contenido son requeridos' });
        }

        let imagen = null;
        if (req.file) {
            imagen = `/uploads/${req.file.filename}`;
        }

        const post = new Post({
            titulo,
            contenido,
            imagen,
            autor: req.user.id,
            likes: [],
            comentarios: []
        });

        await post.save();
        await post.populate('autor', 'nombre email');
        
        res.status(201).json(post);
    } catch (error) {
        console.error('Error en createPost:', error);
        res.status(500).json({ message: 'Error al crear publicación' });
    }
};

const toggleLike = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id;
        
        const post = await Post.findById(id).populate('autor');
        if (!post) {
            return res.status(404).json({ message: 'Publicación no encontrada' });
        }
        
        const likeIndex = post.likes.indexOf(userId);
        
        if (likeIndex === -1) {
            post.likes.push(userId);
            if (post.autor._id.toString() !== userId) {
                await Notification.create({
                    usuario: post.autor._id,
                    tipo: 'like',
                    mensaje: `${req.user.nombre} le gustó tu publicación`,
                    postId: post._id,
                    usuarioOrigen: userId
                });
            }
        } else {
            post.likes.splice(likeIndex, 1);
        }
        
        await post.save();
        await post.populate('likes', 'nombre email');
        
        res.json({ message: likeIndex === -1 ? 'Like agregado' : 'Like quitado', likes: post.likes });
    } catch (error) {
        console.error('Error en toggleLike:', error);
        res.status(500).json({ message: 'Error al procesar like' });
    }
};

// ========== FUNCIÓN DE COMENTARIOS (SIN IMÁGENES, SOLO EMOJIS) ==========
const addComment = async (req, res) => {
    try {
        const { id } = req.params;
        const { contenido } = req.body;
        
        if (!contenido || contenido.trim() === '') {
            return res.status(400).json({ message: 'El comentario no puede estar vacío' });
        }
        
        const post = await Post.findById(id).populate('autor');
        if (!post) {
            return res.status(404).json({ message: 'Publicación no encontrada' });
        }
        
        const nuevoComentario = {
            usuario: req.user.id,
            contenido: contenido.trim(),
            fecha: new Date()
        };
        
        post.comentarios.push(nuevoComentario);
        await post.save();
        
        await post.populate('comentarios.usuario', 'nombre email');
        const comentarioAgregado = post.comentarios[post.comentarios.length - 1];
        
        if (post.autor._id.toString() !== req.user.id) {
            await Notification.create({
                usuario: post.autor._id,
                tipo: 'comentario',
                mensaje: `${req.user.nombre} comentó en tu publicación`,
                postId: post._id,
                usuarioOrigen: req.user.id,
                comentarioId: comentarioAgregado._id
            });
        }
        
        res.status(201).json({ 
            message: 'Comentario agregado',
            comentario: comentarioAgregado
        });
        
    } catch (error) {
        console.error('Error en addComment:', error);
        res.status(500).json({ message: 'Error al agregar comentario' });
    }
};

const deleteComment = async (req, res) => {
    try {
        const { postId, commentId } = req.params;
        
        const post = await Post.findById(postId);
        if (!post) {
            return res.status(404).json({ message: 'Publicación no encontrada' });
        }
        
        const comment = post.comentarios.id(commentId);
        if (!comment) {
            return res.status(404).json({ message: 'Comentario no encontrado' });
        }
        
        if (req.user.role !== 'admin' && comment.usuario.toString() !== req.user.id) {
            return res.status(403).json({ message: 'No tienes permiso para eliminar este comentario' });
        }
        
        comment.deleteOne();
        await post.save();
        
        res.json({ message: 'Comentario eliminado' });
    } catch (error) {
        console.error('Error en deleteComment:', error);
        res.status(500).json({ message: 'Error al eliminar comentario' });
    }
};

const deletePost = async (req, res) => {
    try {
        const { id } = req.params;
        await Post.findByIdAndDelete(id);
        res.json({ message: 'Publicación eliminada' });
    } catch (error) {
        console.error('Error en deletePost:', error);
        res.status(500).json({ message: 'Error al eliminar publicación' });
    }
};

// ========== EXPORTS ==========
module.exports = {
    getPosts,
    createPost,
    toggleLike,
    addComment,
    deleteComment,
    deletePost,
    getNotifications,
    markNotificationsAsRead
};
