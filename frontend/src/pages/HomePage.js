import React, { useState, useEffect } from 'react';
import { 
  Container, 
  Typography, 
  TextField,  
  Grid, 
  Box,
  Chip,
  Divider
} from '@mui/material';
import { Search as SearchIcon } from '@mui/icons-material';
import institutionService from '../services/institutionService';
import InstitutionCard from '../components/InstitutionCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';

const HomePage = () => {
  const [institutions, setInstitutions] = useState([]);
  const [filteredInstitutions, setFilteredInstitutions] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadInstitutions();
  }, []);

  useEffect(() => {
  filterInstitutions();
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [searchTerm, institutions]);

  const loadInstitutions = async () => {
    try {
      setLoading(true);
      const data = await institutionService.getAll();
      setInstitutions(data.institutions || []);
    } catch (err) {
      setError('Error al cargar las instituciones. Por favor, intenta nuevamente.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filterInstitutions = () => {
    if (!searchTerm.trim()) {
      setFilteredInstitutions(institutions);
      return;
    }

    const filtered = institutions.filter(inst => 
      inst.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inst.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (inst.location && inst.location.toLowerCase().includes(searchTerm.toLowerCase()))
    );
    setFilteredInstitutions(filtered);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const institutionTypes = [
    'gobierno', 'ministerio', 'hospital', 'escuela', 
    'alcaldia', 'gobernacion', 'policia', 'tribunal'
  ];

  const getTypeLabel = (type) => {
    const labels = {
      gobierno: 'Gobierno',
      ministerio: 'Ministerios',
      hospital: 'Hospitales',
      escuela: 'Escuelas',
      alcaldia: 'Alcaldías',
      gobernacion: 'Gobernaciones',
      policia: 'Policía',
      tribunal: 'Tribunales'
    };
    return labels[type] || type;
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorAlert message={error} />;

  return (
    <Container maxWidth="lg">
      <Box sx={{ textAlign: 'center', mb: 4, mt: 2 }}>
        <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 2 }}>
          🤫 Cuchicheo
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mb: 3 }}>
          Tu voz anónima contra la opresión
        </Typography>
        
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', mb: 3 }}>
          <TextField
            placeholder="Buscar institución..."
            variant="outlined"
            size="small"
            value={searchTerm}
            onChange={handleSearchChange}
            InputProps={{
              startAdornment: <SearchIcon sx={{ mr: 1 }} />,
            }}
            sx={{ width: 300 }}
          />
        </Box>

        <Typography variant="body2" color="text.secondary">
          Denuncia violaciones a los derechos humanos de forma segura y anónima
        </Typography>
      </Box>

      <Divider sx={{ mb: 4 }} />

      <Box sx={{ mb: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 'bold' }}>
          Categorías:
        </Typography>
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          {institutionTypes.map(type => (
            <Chip
              key={type}
              label={getTypeLabel(type)}
              onClick={() => setSearchTerm(type)}
              variant="outlined"
              sx={{ cursor: 'pointer' }}
            />
          ))}
        </Box>
      </Box>

      <Grid container spacing={3}>
        {filteredInstitutions.length > 0 ? (
          filteredInstitutions.map(institution => (
            <Grid item xs={12} sm={6} md={4} key={institution.id}>
              <InstitutionCard institution={institution} />
            </Grid>
          ))
        ) : (
          <Grid item xs={12}>
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <Typography variant="h6" color="text.secondary">
                {searchTerm ? 'No se encontraron instituciones' : 'No hay instituciones disponibles'}
              </Typography>
            </Box>
          </Grid>
        )}
      </Grid>
    </Container>
  );
};

export default HomePage;