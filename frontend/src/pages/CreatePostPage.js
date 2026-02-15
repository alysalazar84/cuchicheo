import React, { useState, useEffect } from 'react';
import { 
  Container, 
  Typography, 
  TextField, 
  Button, 
  Box,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  FormHelperText,
  Alert,
  Chip,
  Divider
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import institutionService from '../services/institutionService';
import postService from '../services/postService';
import LoadingSpinner from '../components/LoadingSpinner';

const CreatePostPage = () => {
  const navigate = useNavigate();
  const [institutions, setInstitutions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    institution_id: '',
    content: '',
    media_type: 'text'
  });

  useEffect(() => {
    loadInstitutions();
  }, []);

  const loadInstitutions = async () => {
    try {
      const data = await institutionService.getAll();
      setInstitutions(data.institutions || []);
    } catch (err) {
      setError('Error al cargar las instituciones');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (!formData.institution_id) {
      setError('Por favor selecciona una institución');
      return false;
    }
    if (!formData.content.trim()) {
      setError('El contenido no puede estar vacío');
      return false;
    }
    if (formData.content.length < 10) {
      setError('El contenido debe tener al menos 10 caracteres');
      return false;
    }
    if (formData.content.length > 10000) {
      setError('El contenido no puede exceder los 10,000 caracteres');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!validateForm()) return;

    setSubmitting(true);
    try {
      await postService.create(formData);
      setSuccess(true);
      
      setFormData({ institution_id: '', content: '', media_type: 'text' });
      
      setTimeout(() => {
        navigate(`/institution/${formData.institution_id}`);
      }, 3000);
    } catch (err) {
      setError('Error al crear la denuncia. Por favor, intenta nuevamente.');
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const getTypeLabel = (type) => {
    const labels = {
      gobierno: 'Gobierno',
      ministerio: 'Ministerio',
      hospital: 'Hospital',
      escuela: 'Escuela',
      alcaldia: 'Alcaldía',
      gobernacion: 'Gobernación',
      policia: 'Policía',
      tribunal: 'Tribunal'
    };
    return labels[type] || type;
  };

  if (loading) return <LoadingSpinner message="Cargando instituciones..." />;

  return (
    <Container maxWidth="md">
      <Box sx={{ mb: 3, mt: 2 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>
          📝 Nueva Denuncia Anónima
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Tu identidad está protegida. Publica de forma segura y anónima.
        </Typography>
      </Box>

      <Divider sx={{ mb: 3 }} />

      <Box component="form" onSubmit={handleSubmit}>
        <FormControl fullWidth sx={{ mb: 3 }}>
          <InputLabel id="institution-label">Selecciona una institución *</InputLabel>
          <Select
            labelId="institution-label"
            name="institution_id"
            value={formData.institution_id}
            onChange={handleChange}
            label="Selecciona una institución *"
            required
          >
            <MenuItem value="">
              <em>Selecciona una institución</em>
            </MenuItem>
            {institutions.map(inst => (
              <MenuItem key={inst.id} value={inst.id}>
                {inst.name} <Chip label={getTypeLabel(inst.type)} size="small" sx={{ ml: 1 }} />
              </MenuItem>
            ))}
          </Select>
          <FormHelperText>La institución a la que denuncias</FormHelperText>
        </FormControl>

        <TextField
          fullWidth
          multiline
          rows={8}
          name="content"
          value={formData.content}
          onChange={handleChange}
          label="Tu denuncia *"
          placeholder="Describe lo que ocurrió. Sé claro y conciso. Incluye fechas, nombres (si los conoces), y cualquier detalle relevante..."
          variant="outlined"
          helperText={`${formData.content.length}/10000 caracteres`}
          inputProps={{ maxLength: 10000 }}
          sx={{ mb: 3 }}
        />

        <Alert severity="info" sx={{ mb: 3 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
            🔒 Tu anonimato está garantizado
          </Typography>
          <Typography variant="body2">
            No almacenamos tu información personal. Tu IP y dispositivo son anonimizados automáticamente.
          </Typography>
        </Alert>

        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
          <Button
            type="button"
            variant="outlined"
            onClick={() => navigate(-1)}
            disabled={submitting}
          >
            Cancelar
          </Button>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={submitting || !formData.institution_id || !formData.content.trim()}
            sx={{ minWidth: 150 }}
          >
            {submitting ? 'Enviando...' : 'Publicar Denuncia'}
          </Button>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {error}
          </Alert>
        )}

        {success && (
          <Alert severity="success" sx={{ mt: 2 }}>
            ✅ ¡Denuncia publicada exitosamente! Serás redirigido en unos segundos...
          </Alert>
        )}
      </Box>
    </Container>
  );
};

export default CreatePostPage;