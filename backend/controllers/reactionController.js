// backend/controllers/reactionController.js
const db = require('../models');
const crypto = require('crypto');

const hashIP = (ip) => {
  return crypto.createHash('sha256').update(ip + process.env.JWT_SECRET).digest('hex');
};

// Obtener reacciones de una publicación
exports.getReactionsByPost = async (req, res) => {
  try {
    const { postId } = req.params;
    
    const reactions = await db.Reaction.findAll({
      where: { post_id: postId },
      attributes: ['reaction_type', [db.Sequelize.fn('COUNT', db.Sequelize.col('id')), 'count']],
      group: ['reaction_type'],
      raw: true
    });
    
    // Formatear respuesta
    const stats = {
      chevere: 0,
      corre_la_voz: 0
    };
    
    reactions.forEach(r => {
      stats[r.reaction_type] = parseInt(r.count);
    });
    
    res.json({
      success: true,
      stats: stats
    });
  } catch (error) {
    console.error('❌ Error al obtener reacciones:', error);
    res.status(500).json({ error: 'Error al obtener reacciones' });
  }
};

// Dar "Chevere" a una publicación
exports.addChevere = async (req, res) => {
  try {
    const { post_id } = req.body;
    
    if (!post_id) {
      return res.status(400).json({ error: 'ID de publicación requerido' });
    }
    
    // Verificar que la publicación existe
    const post = await db.AnonymousPost.findByPk(post_id);
    if (!post) {
      return res.status(404).json({ error: 'Publicación no encontrada' });
    }
    
    // Crear reacción
    await db.Reaction.create({
      post_id,
      reaction_type: 'chevere',
      ip_hash: hashIP(req.ip),
      device_fingerprint: req.headers['user-agent'] || null
    });
    
    // Actualizar contador en post_stats
    const stats = await db.PostStat.findOne({ where: { post_id } });
    if (stats) {
      stats.chevere_count += 1;
      await stats.save();
    }
    
    res.json({
      success: true,
      message: '¡Chevere! Reacción agregada'
    });
  } catch (error) {
    console.error('❌ Error al agregar chevere:', error);
    res.status(500).json({ error: 'Error al agregar reacción' });
  }
};

// Dar "Corre la voz" a una publicación
exports.addCorreLaVoz = async (req, res) => {
  try {
    const { post_id } = req.body;
    
    if (!post_id) {
      return res.status(400).json({ error: 'ID de publicación requerido' });
    }
    
    // Verificar que la publicación existe
    const post = await db.AnonymousPost.findByPk(post_id);
    if (!post) {
      return res.status(404).json({ error: 'Publicación no encontrada' });
    }
    
    // Crear reacción
    await db.Reaction.create({
      post_id,
      reaction_type: 'corre_la_voz',
      ip_hash: hashIP(req.ip),
      device_fingerprint: req.headers['user-agent'] || null
    });
    
    // Actualizar contador en post_stats
    const stats = await db.PostStat.findOne({ where: { post_id } });
    if (stats) {
      stats.corre_voz_count += 1;
      await stats.save();
    }
    
    res.json({
      success: true,
      message: '¡Corre la voz! Reacción agregada'
    });
  } catch (error) {
    console.error('❌ Error al agregar corre la voz:', error);
    res.status(500).json({ error: 'Error al agregar reacción' });
  }
};