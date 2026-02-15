// backend/controllers/shareController.js
const db = require('../models');
const crypto = require('crypto');

const hashIP = (ip) => {
  return crypto.createHash('sha256').update(ip + process.env.JWT_SECRET).digest('hex');
};

// Obtener compartidos de una publicación
exports.getSharesByPost = async (req, res) => {
  try {
    const { postId } = req.params;
    
    const shares = await db.Share.findAll({
      where: { post_id: postId },
      order: [['created_at', 'DESC']],
      limit: 50
    });
    
    res.json({
      success: true,
      count: shares.length,
      shares: shares
    });
  } catch (error) {
    console.error('❌ Error al obtener compartidos:', error);
    res.status(500).json({ error: 'Error al obtener compartidos' });
  }
};

// Compartir en una plataforma
exports.createShare = async (req, res) => {
  try {
    const { post_id, platform, share_url } = req.body;
    
    if (!post_id || !platform) {
      return res.status(400).json({ error: 'ID de publicación y plataforma son requeridos' });
    }
    
    // Verificar que la publicación existe
    const post = await db.AnonymousPost.findByPk(post_id);
    if (!post) {
      return res.status(404).json({ error: 'Publicación no encontrada' });
    }
    
    // Crear registro de compartido
    const share = await db.Share.create({
      post_id,
      platform,
      share_url: share_url || null,
      ip_hash: hashIP(req.ip)
    });
    
    // Actualizar contador en post_stats
    const stats = await db.PostStat.findOne({ where: { post_id } });
    if (stats) {
      stats.share_count += 1;
      await stats.save();
    }
    
    res.json({
      success: true,
      message: `¡Compartido en ${platform}!`,
      share: share
    });
  } catch (error) {
    console.error('❌ Error al crear compartido:', error);
    res.status(500).json({ error: 'Error al crear compartido' });
  }
};

// Obtener estadísticas de compartidos
exports.getShareStats = async (req, res) => {
  try {
    const { postId } = req.params;
    
    const shares = await db.Share.findAll({
      where: { post_id: postId },
      attributes: ['platform', [db.Sequelize.fn('COUNT', db.Sequelize.col('id')), 'count']],
      group: ['platform'],
      raw: true
    });
    
    const stats = {};
    shares.forEach(s => {
      stats[s.platform] = parseInt(s.count);
    });
    
    res.json({
      success: true,
      stats: stats
    });
  } catch (error) {
    console.error('❌ Error al obtener estadísticas:', error);
    res.status(500).json({ error: 'Error al obtener estadísticas' });
  }
};