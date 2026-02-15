import React, { useState, useEffect, useCallback } from 'react';
import { 
  useParams,
  useNavigate
} from 'react-router-dom';
import { 
  Container, 
  Typography, 
  Box,
  Button,
  Chip,
  Divider,
  IconButton,
  Tooltip,
  Alert
} from '@mui/material';
import { ArrowBack, Add } from '@mui/icons-material';
import institutionService from '../services/institutionService';
import postService from '../services/postService';
import PostCard from '../components/PostCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';

const InstitutionPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [institution, setInstitution] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadInstitutionData = useCallback(async () => {
    try {
      console.log('🔍 Cargando datos de institución ID:', id);
      setLoading(true);
      
      // Cargar institución
      const instData = await institutionService.getById(id);
      console.log('✅ Institución recibida:', instData);
      setInstitution(instData.institution);

      // Cargar posts
      const postData = await postService.getByInstitution(id);
      console.log('✅ Posts recibidos:', postData);
      
      // El backend devuelve los posts en la clave "rows"
      if (postData.rows && Array.isArray(postData.rows)) {
        console.log('📊 Posts encontrados:', postData.rows.length);
        setPosts(postData.rows);
      } else {
        console.log('⚠️ No se encontraron posts o estructura incorrecta');
        console.log('Estructura recibida:', Object.keys(postData));
        setPosts([]);
      }
    } catch (err) {
      console.error('❌ Error al cargar datos:', err);
      setError('Error al cargar los datos. Por favor, intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadInstitutionData();
  }, [loadInstitutionData]);

  const handleReactionAdded = useCallback(() => {
    // Recargar posts para actualizar contadores
    loadInstitutionData();
  }, [loadInstitutionData]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorAlert message={error} />;
  if (!institution) return <ErrorAlert message="Institución no encontrada" />;

  return (
    <Container maxWidth="md">
      {/* Header */}
      <Box sx={{ mb: 3, mt: 2 }}>
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate(-1)}
          sx={{ mb: 2 }}
        >
          Volver
        </Button>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>
              {institution.name}
            </Typography>
            <Chip label={institution.type} color="primary" />
          </Box>
          <Tooltip title="Nueva denuncia">
            <IconButton
              onClick={() => navigate('/create-post')}
              color="primary"
              size="large"
              sx={{ 
                backgroundColor: 'primary.main',
                color: 'white',
                '&:hover': { backgroundColor: 'primary.dark' }
              }}
            >
              <Add fontSize="large" />
            </IconButton>
          </Tooltip>
        </Box>

        {institution.location && (
          <Typography variant="body1" color="text.secondary" sx={{ mb: 1 }}>
            📍 {institution.location}
          </Typography>
        )}

        {institution.description && (
          <Typography variant="body1" color="text.secondary">
            {institution.description}
          </Typography>
        )}
      </Box>

      <Divider sx={{ mb: 3 }} />

      {/* Posts Section */}
      <Box sx={{ mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            Denuncias ({posts.length})
          </Typography>
          {posts.length === 0 && (
            <Typography variant="body2" color="text.secondary">
              No hay denuncias aún
            </Typography>
          )}
        </Box>

        {posts.length > 0 ? (
          <>
            <Alert severity="info" sx={{ mb: 2 }}>
              Se encontraron {posts.length} denuncias para esta institución
            </Alert>
            {posts.map(post => (
              <PostCard 
                key={post.id} 
                post={post} 
                onReactionAdded={handleReactionAdded}
              />
            ))}
          </>
        ) : (
          <Box sx={{ textAlign: 'center', py: 4, border: '2px dashed', borderColor: 'divider', borderRadius: 2 }}>
            <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
              🤫 Aún no hay denuncias
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Sé el primero en compartir tu experiencia
            </Typography>
            <Button
              variant="contained"
              onClick={() => navigate('/create-post')}
              startIcon={<Add />}
            >
              Crear denuncia
            </Button>
          </Box>
        )}
      </Box>
    </Container>
  );
};

export default InstitutionPage;