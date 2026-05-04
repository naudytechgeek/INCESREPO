const LoginLog = require('../models/LoginLog');

exports.getLoginLogs = async (req, res) => {
    try {
        const logs = await LoginLog.find()
            .populate('usuario', 'nombre email role')
            .sort({ fecha: -1 })
            .limit(100);
        
        res.json(logs);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener logs' });
    }
};

exports.getUserLoginLogs = async (req, res) => {
    try {
        const { userId } = req.params;
        const logs = await LoginLog.find({ usuario: userId })
            .populate('usuario', 'nombre email')
            .sort({ fecha: -1 });
        
        res.json(logs);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener logs del usuario' });
    }
};