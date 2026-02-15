import React from 'react';
import { Card, CardContent, Typography, Chip, Box } from '@mui/material';
import { Link } from 'react-router-dom';

const InstitutionCard = ({ institution }) => {
  const getTypeColor = (type) => {
    const colors = {
      gobierno: 'primary',
      ministerio: 'secondary',
      hospital: 'success',
      escuela: 'info',
      alcaldia: 'warning',
      gobernacion: 'error',
      policia: 'error',
      tribunal: 'info',
      otro: 'default'
    };
    return colors[type] || 'default';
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
      tribunal: 'Tribunal',
      otro: 'Otro'
    };
    return labels[type] || type;
  };

  return (
    <Card 
      component={Link} 
      to={`/institution/${institution.id}`}
      sx={{ 
        mb: 2, 
        textDecoration: 'none',
        transition: 'transform 0.2s',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: 4
        }
      }}
    >
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 1 }}>
          <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'text.primary' }}>
            {institution.name}
          </Typography>
          <Chip 
            label={getTypeLabel(institution.type)} 
            color={getTypeColor(institution.type)}
            size="small"
          />
        </Box>
        
        {institution.location && (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            📍 {institution.location}
          </Typography>
        )}
        
        {institution.description && (
          <Typography variant="body2" color="text.secondary">
            {institution.description.length > 100 
              ? institution.description.substring(0, 100) + '...' 
              : institution.description}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};

export default InstitutionCard;