// backend/controllers/institutionController.js
const db = require('../models');

// Obtener todas las instituciones
exports.getAllInstitutions = async (req, res) => {
  try {
    console.log('🔍 [InstitutionController] Obteniendo todas las instituciones...');
    
    const institutions = await db.Institution.findAll({
      where: { is_active: 1 },
      order: [['name', 'ASC']],
      attributes: ['id', 'name', 'type', 'location', 'description', 'is_active', 'verified']
    });
    
    console.log(`✅ [InstitutionController] Encontradas ${institutions.length} instituciones activas`);
    
    res.json({
      success: true,
      count: institutions.length,
      institutions: institutions
    });
  } catch (error) {
    console.error('❌ [InstitutionController] Error al obtener instituciones:', error);
    res.status(500).json({ error: 'Error al obtener instituciones' });
  }
};

// Obtener una institución por ID
exports.getInstitutionById = async (req, res) => {
  try {
    const { id } = req.params;
    
    console.log(`🔍 [InstitutionController] Obteniendo institución con ID: ${id}`);
    
    const institution = await db.Institution.findByPk(id, {
      where: { is_active: true },
      include: [{
        model: db.AnonymousPost,
        as: 'posts',
        where: { is_hidden: false },
        required: false,
        attributes: ['id', 'content', 'media_type', 'created_at', 'is_verified'],
        limit: 10,
        order: [['created_at', 'DESC']]
      }]
    });
    
    if (!institution) {
      console.log(`⚠️ [InstitutionController] Institución no encontrada: ${id}`);
      return res.status(404).json({ error: 'Institución no encontrada' });
    }
    
    console.log(`✅ [InstitutionController] Institución encontrada: ${institution.name}`);
    
    res.json({
      success: true,
      institution: institution
    });
  } catch (error) {
    console.error('❌ [InstitutionController] Error al obtener institución:', error);
    res.status(500).json({ error: 'Error al obtener institución' });
  }
};

// Obtener instituciones por tipo
exports.getInstitutionsByType = async (req, res) => {
  try {
    const { type } = req.params;
    
    console.log(`🔍 [InstitutionController] Obteniendo instituciones por tipo: ${type}`);
    
    const institutions = await db.Institution.findAll({
      where: { 
        type: type,
        is_active: true 
      },
      order: [['name', 'ASC']],
      attributes: ['id', 'name', 'type', 'location', 'description', 'is_active', 'verified']
    });
    
    console.log(`✅ [InstitutionController] Encontradas ${institutions.length} instituciones de tipo ${type}`);
    
    res.json({
      success: true,
      count: institutions.length,
      institutions: institutions
    });
  } catch (error) {
    console.error('❌ [InstitutionController] Error al obtener instituciones por tipo:', error);
    res.status(500).json({ error: 'Error al obtener instituciones' });
  }
};

// Crear nueva institución (propuesta)
exports.createInstitutionProposal = async (req, res) => {
  try {
    const { name, type, description, location, address } = req.body;
    
    console.log(`📝 [InstitutionController] Creando propuesta de institución: ${name}`);
    
    // Validar datos
    if (!name || !type) {
      console.log('⚠️ [InstitutionController] Nombre y tipo son requeridos');
      return res.status(400).json({ error: 'Nombre y tipo son requeridos' });
    }
    
    // Crear propuesta
    const proposal = await db.InstitutionProposal.create({
      name,
      type,
      description,
      location,
      address,
      proposer_ip_hash: req.ip,
      status: 'pending'
    });
    
    console.log(`✅ [InstitutionController] Propuesta creada con ID: ${proposal.id}`);
    
    res.status(201).json({
      success: true,
      message: 'Propuesta de institución creada exitosamente',
      proposal: proposal
    });
  } catch (error) {
    console.error('❌ [InstitutionController] Error al crear propuesta:', error);
    res.status(500).json({ error: 'Error al crear propuesta' });
  }
};

// Buscar instituciones
exports.searchInstitutions = async (req, res) => {
  try {
    const { query } = req.params;
    
    console.log(`🔍 [InstitutionController] Buscando instituciones con query: ${query}`);
    
    const institutions = await db.Institution.findAll({
      where: {
        is_active: true,
        name: {
          [db.Sequelize.Op.like]: `%${query}%`
        }
      },
      limit: 20,
      order: [['name', 'ASC']],
      attributes: ['id', 'name', 'type', 'location', 'description', 'is_active', 'verified']
    });
    
    console.log(`✅ [InstitutionController] Encontradas ${institutions.length} instituciones que coinciden con "${query}"`);
    
    res.json({
      success: true,
      count: institutions.length,
      institutions: institutions
    });
  } catch (error) {
    console.error('❌ [InstitutionController] Error al buscar instituciones:', error);
    res.status(500).json({ error: 'Error al buscar instituciones' });
  }
};