
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../configuracion/axios';
import { Button, Container, List, ListItem, ListItemText, Typography, Alert, CircularProgress, Breadcrumbs, Link, Box } from '@mui/material';
import { Home, List as ListIcon, Delete } from '@mui/icons-material';

const EliminarProveedor = () => {
  const [proveedores, setProveedores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [eliminando, setEliminando] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    cargarProveedores();
  }, []);

  const cargarProveedores = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await api.get('/proveedores', {
        headers: {
          'X-API-KEY': 'CLAVE-SEGURA-API-123',
        }
      });
      setProveedores(response.data.items);
    } catch (error) {
      console.error('Error al obtener los proveedores:', error);
      setError('Error al cargar los proveedores. Por favor, inténtalo de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const eliminarProveedor = async (id, nombre) => {
    const confirmacion = window.confirm(
      `¿Estás seguro de que quieres eliminar el proveedor "${nombre}"?\n\nEsta acción no se puede deshacer.`
    );

    if (!confirmacion) {
      return;
    }

    setEliminando(id);
    setError(null);

    try {
      await api.delete(`/proveedores/${id}`, {
        headers: {
          'X-API-KEY': 'CLAVE-SEGURA-API-123',
        }
      });

      // Actualizar la lista local
      setProveedores(proveedores.filter(p => p.id !== id));
      
      // Mostrar mensaje de éxito
      alert(`Proveedor "${nombre}" eliminado correctamente`);
      
      // Redirigir a la lista de proveedores
      navigate('/proveedores');
    } catch (error) {
      console.error('Error al eliminar el proveedor:', error);
      setError(`Error al eliminar el proveedor "${nombre}". Por favor, inténtalo de nuevo.`);
    } finally {
      setEliminando(null);
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '200px' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ padding: '20px' }}>
        <Alert severity="error" onClose={() => setError(null)}>
          {error}
        </Alert>
        <Button 
          variant="contained" 
          onClick={cargarProveedores}
          sx={{ marginTop: '10px' }}
        >
          Reintentar
        </Button>
      </Box>
    );
  }

  return (
    <Box>
      {/* Breadcrumb Navigation */}
      <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 3 }}>
        <Link
          underline="hover"
          color="inherit"
          href="/"
          sx={{ display: 'flex', alignItems: 'center' }}
        >
          <Home sx={{ mr: 0.5 }} fontSize="inherit" />
          Inicio
        </Link>
        <Link
          underline="hover"
          color="inherit"
          href="/proveedores"
          sx={{ display: 'flex', alignItems: 'center' }}
        >
          <ListIcon sx={{ mr: 0.5 }} fontSize="inherit" />
          Proveedores
        </Link>
        <Typography color="text.primary" sx={{ display: 'flex', alignItems: 'center' }}>
          <Delete sx={{ mr: 0.5 }} fontSize="inherit" />
          Eliminar Proveedores
        </Typography>
      </Breadcrumbs>

      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1">
          Eliminar Proveedores
        </Typography>
        <Button 
          variant="outlined" 
          color="primary" 
          onClick={() => navigate('/proveedores')}
        >
          Volver a Gestión
        </Button>
      </Box>

      {proveedores.length === 0 ? (
        <Alert severity="info">
          No hay proveedores disponibles para eliminar.
        </Alert>
      ) : (
        <List>
          {proveedores.map((proveedor) => (
            <ListItem 
              key={proveedor.id}
              sx={{ 
                border: '1px solid #e0e0e0', 
                marginBottom: '10px', 
                borderRadius: '4px',
                backgroundColor: eliminando === proveedor.id ? '#fff3e0' : 'white',
                '&:hover': {
                  backgroundColor: eliminando === proveedor.id ? '#fff3e0' : '#fafafa'
                }
              }}
            >
              <ListItemText
                primary={proveedor.nombreLegal}
                secondary={
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      <strong>Nombre Comercial:</strong> {proveedor.nombreComercial}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      <strong>ID Tributario:</strong> {proveedor.idTributario}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      <strong>País:</strong> {proveedor.pais}
                    </Typography>
                    {proveedor.email && (
                      <Typography variant="body2" color="text.secondary">
                        <strong>Email:</strong> {proveedor.email}
                      </Typography>
                    )}
                  </Box>
                }
              />
              <Button 
                variant="contained" 
                color="error" 
                onClick={() => eliminarProveedor(proveedor.id, proveedor.nombreLegal)}
                disabled={eliminando === proveedor.id}
                sx={{ marginLeft: '10px' }}
              >
                {eliminando === proveedor.id ? 'Eliminando...' : 'Eliminar'}
              </Button>
            </ListItem>
          ))}
        </List>
      )}
    </Box>
  );
};

export default EliminarProveedor;
