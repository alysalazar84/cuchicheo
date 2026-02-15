// backend/controllers/postController.js
const db = require('../models');
const crypto = require('crypto');

// Función para generar hash de IP (anonimato)
const hashIP = (ip) => {
  const secret = process.env.JWT_SECRET || 'fallback_secret_key_for_development';
  return crypto.createHash('sha256').update(ip + secret).digest('hex');
};

// Obtener todas las publicaciones
exports.getAllPosts = async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    
    const offset = (page - 1) * limit;
    
    console.log('🔍 [getAllPosts] Obteniendo publicaciones...');
    
    const { count, rows } = await db.AnonymousPost.findAndCountAll({
      where: { 
        [db.Sequelize.Op.or]: [
          { is_hidden: false },
          { is_hidden: 0 },
          { is_hidden: null }
        ]
      },
      include: [{
        model: db.Institution,
        as: 'institution',
        attributes: ['id', 'name', 'type']
      }],
      order: [['created_at', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });
    
    console.log(`✅ [getAllPosts] Encontradas ${count} publicaciones`);
    
    res.json({
      success: true,
      count: count,
      page: parseInt(page),
      totalPages: Math.ceil(count / limit),
       rows
    });
  } catch (error) {
    console.error('❌ [getAllPosts] Error:', error);
    res.status(500).json({ error: 'Error al obtener publicaciones' });
  }
};

// Obtener publicaciones por institución
exports.getPostsByInstitution = async (req, res) => {
  try {
    const { institutionId } = req.params;
    const { page = 1, limit = 20 } = req.query;
    
    const offset = (page - 1) * limit;
    
    console.log(`🔍 [getPostsByInstitution] Buscando posts para institución ID: ${institutionId}`);
    
    // Verificar que la institución existe
    const institution = await db.Institution.findByPk(institutionId);
    if (!institution) {
      console.log('⚠️ [getPostsByInstitution] Institución no encontrada');
      return res.status(404).json({ error: 'Institución no encontrada' });
    }
    
    console.log(`✅ [getPostsByInstitution] Institución encontrada: ${institution.name}`);
    
    // Consulta definitiva con múltiples formas de verificar is_hidden
    const { count, rows } = await db.AnonymousPost.findAndCountAll({
      where: {
        institution_id: parseInt(institutionId),
        // Usar múltiples condiciones para asegurar que se muestren las denuncias visibles
        [db.Sequelize.Op.or]: [
          { is_hidden: false },
          { is_hidden: 0 },
          { is_hidden: null }
        ]
      },
      include: [{
        model: db.Institution,
        as: 'institution',
        attributes: ['id', 'name', 'type']
      }],
      order: [['created_at', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });
    
    console.log(`✅ [getPostsByInstitution] Encontrados ${count} posts`);
    rows.forEach(post => {
      console.log(`   - ID: ${post.id}, is_hidden: ${post.is_hidden}, Content: ${post.content.substring(0, 50)}...`);
    });
    
    res.json({
      success: true,
      institution: {
        id: institution.id,
        name: institution.name,
        type: institution.type
      },
      count: count,
      page: parseInt(page),
      totalPages: Math.ceil(count / limit),
       rows
    });
  } catch (error) {
    console.error('❌ [getPostsByInstitution] Error:', error);
    res.status(500).json({ error: 'Error al obtener publicaciones' });
  }
};

// Obtener una publicación por ID
exports.getPostById = async (req, res) => {
  try {
    const { id } = req.params;
    
    console.log(`🔍 [getPostById] Buscando post con ID: ${id}`);
    
    const post = await db.AnonymousPost.findByPk(id, {
      where: {
        [db.Sequelize.Op.or]: [
          { is_hidden: false },
          { is_hidden: 0 },
          { is_hidden: null }
        ]
      },
      include: [{
        model: db.Institution,
        as: 'institution',
        attributes: ['id', 'name', 'type', 'location']
      }]
    });
    
    if (!post) {
      console.log('⚠️ [getPostById] Post no encontrado');
      return res.status(404).json({ error: 'Publicación no encontrada' });
    }
    
    console.log(`✅ [getPostById] Post encontrado: ${post.content.substring(0, 50)}...`);
    
    res.json({
      success: true,
      post: post
    });
  } catch (error) {
    console.error('❌ [getPostById] Error:', error);
    res.status(500).json({ error: 'Error al obtener publicación' });
  }
};

// Crear nueva publicación anónima
exports.createPost = async (req, res) => {
  try {
    console.log('📝 [createPost] Creando nueva publicación...');
    console.log('   Datos recibidos:', JSON.stringify(req.body, null, 2));
    
    const { institution_id, content, media_type, media_url, latitude, longitude } = req.body;
    
    // Validar datos
    if (!institution_id || !content) {
      console.log('⚠️ [createPost] Datos incompletos');
      return res.status(400).json({ error: 'Institución y contenido son requeridos' });
    }
    
    if (content.length > 10000) {
      return res.status(400).json({ error: 'El contenido excede el límite de 10,000 caracteres' });
    }
    
    // Verificar que la institución existe
    console.log(`🔍 [createPost] Buscando institución con ID: ${institution_id}`);
    const institution = await db.Institution.findByPk(institution_id);
    if (!institution) {
      console.log('❌ [createPost] Institución no encontrada');
      return res.status(404).json({ error: 'Institución no encontrada' });
    }
    console.log(`✅ [createPost] Institución encontrada: ${institution.name}`);
    
    // Crear publicación anónima
    console.log('💾 [createPost] Creando publicación en la base de datos...');
    const post = await db.AnonymousPost.create({
      institution_id: parseInt(institution_id),
      content,
      media_type: media_type || 'text',
      media_url: media_url || null,
      latitude: latitude || null,
      longitude: longitude || null,
      ip_hash: hashIP(req.ip),
      device_fingerprint: req.headers['user-agent'] || null,
      user_agent_hash: hashIP(req.headers['user-agent'] || ''),
      is_hidden: 0,
      is_verified: 0,
      report_count: 0
    });
    
    console.log(`✅ [createPost] Publicación creada con ID: ${post.id}`);
    console.log(`   - institution_id: ${post.institution_id}`);
    console.log(`   - is_hidden: ${post.is_hidden}`);
    console.log(`   - content: ${post.content.substring(0, 50)}...`);
    
    // Crear estadísticas iniciales
    console.log('📊 [createPost] Creando estadísticas iniciales...');
    try {
      await db.PostStat.create({
        post_id: post.id,
        chevere_count: 0,
        corre_voz_count: 0,
        share_count: 0,
        view_count: 0
      });
      console.log('✅ [createPost] Estadísticas creadas');
    } catch (statError) {
      console.error('⚠️ [createPost] Error al crear estadísticas:', statError.message);
    }
    
    res.status(201).json({
      success: true,
      message: 'Publicación creada exitosamente',
      post: post
    });
    
  } catch (error) {
    console.error('❌❌ [createPost] Error CRÍTICO:', error);
    console.error('Stack trace:', error.stack);
    res.status(500).json({ 
      error: 'Error al crear publicación',
      details: error.message 
    });
  }
};

// Reportar una publicación
exports.reportPost = async (req, res) => {
  try {
    const { id } = req.params;
    const { reason, description } = req.body;
    
    console.log(`🚩 [reportPost] Reportando post ID: ${id}`);
    
    const post = await db.AnonymousPost.findByPk(id);
    if (!post) {
      return res.status(404).json({ error: 'Publicación no encontrada' });
    }
    
    // Crear reporte
    await db.PostReport.create({
      post_id: id,
      reason: reason || 'otro',
      description: description || null,
      reporter_ip_hash: hashIP(req.ip),
      reporter_device_fingerprint: req.headers['user-agent'] || null
    });
    
    // Incrementar contador de reportes
    post.report_count += 1;
    await post.save();
    
    // Si tiene más de 5 reportes, marcar como oculta
    if (post.report_count >= 5) {
      post.is_hidden = 1;
      await post.save();
      console.log(`⚠️ [reportPost] Post ${id} ocultado por exceso de reportes`);
    }
    
    console.log(`✅ [reportPost] Post ${id} reportado exitosamente`);
    
    res.json({
      success: true,
      message: 'Publicación reportada exitosamente'
    });
  } catch (error) {
    console.error('❌ [reportPost] Error:', error);
    res.status(500).json({ error: 'Error al reportar publicación' });
  }
};

// Eliminar/Ocultar publicación (admin)
exports.deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    
    console.log(`🗑️ [deletePost] Ocultando post ID: ${id}`);
    
    const post = await db.AnonymousPost.findByPk(id);
    if (!post) {
      return res.status(404).json({ error: 'Publicación no encontrada' });
    }
    
    // En lugar de eliminar, ocultamos (soft delete)
    post.is_hidden = 1;
    await post.save();
    
    console.log(`✅ [deletePost] Post ${id} ocultado exitosamente`);
    
    res.json({
      success: true,
      message: 'Publicación oculta exitosamente'
    });
  } catch (error) {
    console.error('❌ [deletePost] Error:', error);
    res.status(500).json({ error: 'Error al ocultar publicación' });
  }
};