import React, { useState } from 'react';
import { 
  Card, 
  CardContent, 
  Typography, 
  Box, 
  Chip, 
  IconButton, 
  Dialog, 
  DialogTitle, 
  DialogContent,
  DialogActions,
  Button,
  Tooltip
} from '@mui/material';
import { 
  ThumbUpAlt as ChevereIcon, 
  Share as ShareIcon, 
  Flag as ReportIcon,
  AccessTime,
  LocationOn
} from '@mui/icons-material';
import reactionService from '../services/reactionService';
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';

const PostCard = ({ post, onReactionAdded }) => {
  const [openDialog, setOpenDialog] = useState(false);
  const [dialogContent, setDialogContent] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChevere = async () => {
    setLoading(true);
    try {
      await reactionService.addChevere(post.id);
      if (onReactionAdded) onReactionAdded();
    } catch (error) {
      console.error('Error al agregar Chevere:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCorreLaVoz = async () => {
    setLoading(true);
    try {
      await reactionService.addCorreLaVoz(post.id);
      if (onReactionAdded) onReactionAdded();
    } catch (error) {
      console.error('Error al agregar Corre la voz:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleReport = () => {
    setDialogContent('report');
    setOpenDialog(true);
  };

  const handleViewFull = () => {
    setDialogContent('full');
    setOpenDialog(true);
  };

  return (
    <>
      <Card sx={{ mb: 2 }}>
        <CardContent>
          {post.institution && (
            <Box sx={{ mb: 1 }}>
              <Chip 
                label={post.institution.name} 
                color="primary" 
                size="small" 
              />
              <Typography variant="caption" color="text.secondary" sx={{ ml: 1 }}>
                {post.institution.type}
              </Typography>
            </Box>
          )}

          <Typography 
            variant="body1" 
            sx={{ 
              mb: 2, 
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word'
            }}
          >
            {post.content.length > 300 
              ? post.content.substring(0, 300) + '...' 
              : post.content}
          </Typography>

          {post.content.length > 300 && (
            <Button 
              size="small" 
              onClick={handleViewFull}
              sx={{ mb: 2 }}
            >
              Ver más
            </Button>
          )}

          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', alignItems: 'center' }}>
            <Chip 
              icon={<AccessTime />}
              label={formatDistanceToNow(new Date(post.created_at), { locale: es }) + ' atrás'}
              size="small"
              variant="outlined"
            />
            
            {post.latitude && post.longitude && (
              <Chip 
                icon={<LocationOn />}
                label="Ubicación"
                size="small"
                variant="outlined"
              />
            )}

            <Chip 
              label={post.media_type === 'text' ? 'Texto' : post.media_type}
              size="small"
              color={post.media_type === 'text' ? 'default' : 'secondary'}
            />
          </Box>

          <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
            <Tooltip title="¡Chevere! (Me gusta)">
              <IconButton 
                onClick={handleChevere} 
                disabled={loading}
                size="small"
                sx={{ 
                  color: 'primary.main',
                  '&:hover': { backgroundColor: 'rgba(25, 118, 210, 0.08)' }
                }}
              >
                <ChevereIcon />
              </IconButton>
            </Tooltip>

            <Tooltip title="¡Corre la voz! (Compartir)">
              <IconButton 
                onClick={handleCorreLaVoz} 
                disabled={loading}
                size="small"
                sx={{ 
                  color: 'secondary.main',
                  '&:hover': { backgroundColor: 'rgba(220, 0, 78, 0.08)' }
                }}
              >
                <ShareIcon />
              </IconButton>
            </Tooltip>

            <Tooltip title="Reportar">
              <IconButton 
                onClick={handleReport} 
                size="small"
                sx={{ 
                  color: 'error.main',
                  '&:hover': { backgroundColor: 'rgba(244, 67, 54, 0.08)' }
                }}
              >
                <ReportIcon />
              </IconButton>
            </Tooltip>
          </Box>
        </CardContent>
      </Card>

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>
          {dialogContent === 'full' ? 'Publicación completa' : 'Reportar publicación'}
        </DialogTitle>
        <DialogContent>
          {dialogContent === 'full' ? (
            <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
              {post.content}
            </Typography>
          ) : (
            <Typography variant="body1">
              ¿Estás seguro de que quieres reportar esta publicación? Los reportes ayudan a mantener la comunidad segura.
            </Typography>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancelar</Button>
          {dialogContent === 'report' && (
            <Button onClick={() => {
              setOpenDialog(false);
            }} color="error">
              Reportar
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </>
  );
};

export default PostCard;