import React from 'react';
import { 
  Container, 
  Typography, 
  Box,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Chip
} from '@mui/material';
import { Security, VisibilityOff, People, Lightbulb, VerifiedUser } from '@mui/icons-material';

const AboutPage = () => {
  return (
    <Container maxWidth="md">
      <Box sx={{ mb: 3, mt: 2 }}>
        <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 1 }}>
          🤫 Cuchicheo
        </Typography>
        <Typography variant="h6" color="text.secondary">
          Tu voz anónima contra la opresión
        </Typography>
      </Box>

      <Divider sx={{ mb: 4 }} />

      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 2 }}>
          🎯 Nuestra Misión
        </Typography>
        <Typography variant="body1" paragraph>
          Cuchicheo es una plataforma segura y anónima para denunciar violaciones a los derechos humanos, corrupción y abusos de poder en regímenes dictatoriales que no permiten la libertad de expresión.
        </Typography>
        <Typography variant="body1" paragraph>
          Creemos en el poder de la verdad y en el derecho de cada ciudadano a ser escuchado sin miedo a represalias.
        </Typography>
      </Box>

      <Divider sx={{ mb: 4 }} />

      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>
          ✨ Características
        </Typography>
        
        <List>
          <ListItem>
            <ListItemIcon>
              <Security color="primary" />
            </ListItemIcon>
            <ListItemText 
              primary="Totalmente Anónimo"
              secondary="Tu identidad está protegida. No almacenamos información personal."
            />
          </ListItem>

          <ListItem>
            <ListItemIcon>
              <VisibilityOff color="primary" />
            </ListItemIcon>
            <ListItemText 
              primary="Sin Registro Requerido"
              secondary="No necesitas crear una cuenta. Publica de forma inmediata y segura."
            />
          </ListItem>

          <ListItem>
            <ListItemIcon>
              <People color="primary" />
            </ListItemIcon>
            <ListItemText 
              primary="Comunidad Solidaria"
              secondary="Reacciones como 'Chevere' y 'Corre la voz' para apoyar las denuncias."
            />
          </ListItem>

          <ListItem>
            <ListItemIcon>
              <Lightbulb color="primary" />
            </ListItemIcon>
            <ListItemText 
              primary="Amplio Alcance"
              secondary="Comparte denuncias en redes sociales para mayor visibilidad."
            />
          </ListItem>
        </List>
      </Box>

      <Divider sx={{ mb: 4 }} />

      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>
          📖 ¿Cómo Funciona?
        </Typography>
        
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
              1. Selecciona una Institución
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Elige la institución gubernamental, hospital, escuela u otra entidad que deseas denunciar.
            </Typography>
          </Box>

          <Box>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
              2. Escribe tu Denuncia
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Describe lo ocurrido de manera clara y concisa. Puedes incluir texto, imágenes, videos o documentos.
            </Typography>
          </Box>

          <Box>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
              3. Publica Anónimamente
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Tu denuncia se publica sin revelar tu identidad. Solo se almacena información anonimizada.
            </Typography>
          </Box>

          <Box>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
              4. Comparte y Apoya
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Otros usuarios pueden apoyar tu denuncia con reacciones y compartirla en redes sociales.
            </Typography>
          </Box>
        </Box>
      </Box>

      <Divider sx={{ mb: 4 }} />

      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 2 }}>
          🔒 Privacidad y Seguridad
        </Typography>
        
        <List>
          <ListItem>
            <ListItemIcon>
              <VerifiedUser color="success" />
            </ListItemIcon>
            <ListItemText 
              primary="Anonimización de IP"
              secondary="Tu dirección IP se convierte en un hash irreversible."
            />
          </ListItem>

          <ListItem>
            <ListItemIcon>
              <VerifiedUser color="success" />
            </ListItemIcon>
            <ListItemText 
              primary="Fingerprinting de Dispositivo"
              secondary="Identificadores de dispositivo son anonimizados."
            />
          </ListItem>

          <ListItem>
            <ListItemIcon>
              <VerifiedUser color="success" />
            </ListItemIcon>
            <ListItemText 
              primary="Sin Cookies de Identificación"
              secondary="No usamos cookies para rastrear usuarios individuales."
            />
          </ListItem>

          <ListItem>
            <ListItemIcon>
              <VerifiedUser color="success" />
            </ListItemIcon>
            <ListItemText 
              primary="Encriptación"
              secondary="Los datos sensibles se encriptan en tránsito y en reposo."
            />
          </ListItem>
        </List>
      </Box>

      <Divider sx={{ mb: 4 }} />

      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 2 }}>
          ⚠️ Aviso Importante
        </Typography>
        <Typography variant="body1" paragraph>
          Cuchicheo es una herramienta para la libertad de expresión, pero pedimos responsabilidad:
        </Typography>
        <List>
          <ListItem>
            <ListItemText secondary="• Publica información veraz y comprobable" />
          </ListItem>
          <ListItem>
            <ListItemText secondary="• Evita la difamación y ataques personales" />
          </ListItem>
          <ListItem>
            <ListItemText secondary="• Respeta los derechos de terceros" />
          </ListItem>
          <ListItem>
            <ListItemText secondary="• Las denuncias falsas pueden ser reportadas y ocultadas" />
          </ListItem>
        </List>
      </Box>

      <Divider sx={{ mb: 4 }} />

      <Box sx={{ textAlign: 'center', py: 4, backgroundColor: 'primary.main', borderRadius: 2 }}>
        <Typography variant="h6" sx={{ color: 'white', mb: 2 }}>
          🗣️ Tu voz importa. Únete a la resistencia pacífica.
        </Typography>
        <Chip 
          label="Denuncia ahora" 
          color="secondary" 
          sx={{ fontWeight: 'bold' }}
        />
      </Box>
    </Container>
  );
};

export default AboutPage;