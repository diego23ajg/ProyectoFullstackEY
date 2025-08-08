
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../configuracion/axios';  // Usamos la instancia de Axios configurada
import { Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, CircularProgress, Alert, Breadcrumbs, Link, Typography, Box } from '@mui/material';
import { Home, List as ListIcon, Security } from '@mui/icons-material';
import ScreeningModal from './ScreeningModal';

const Proveedores = () => {
  const [proveedores, setProveedores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [eliminando, setEliminando] = useState(null);
  const [screeningModal, setScreeningModal] = useState({ open: false, proveedor: null });
  const navigate = useNavigate();

  useEffect(() => {
    cargarProveedores();
  }, []);  // El array vacío asegura que esta función se ejecute solo una vez al cargar el componente

  const cargarProveedores = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await api.get('/proveedores', {
        headers: {
          'X-API-KEY': 'CLAVE-SEGURA-API-123',  // Asegúrate de que esta sea la clave correcta
        }
      });
      setProveedores(response.data.items);  // Guardamos la respuesta en el estado
    } catch (error) {
      console.error('Hubo un error al obtener los proveedores:', error);
      setError('Error al cargar los proveedores. Por favor, inténtalo de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const handleEditar = (id) => {
    navigate(`/editar/${id}`);
  };

  const handleEliminar = async (id, nombre) => {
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
    } catch (error) {
      console.error('Error al eliminar el proveedor:', error);
      setError(`Error al eliminar el proveedor "${nombre}". Por favor, inténtalo de nuevo.`);
    } finally {
      setEliminando(null);
    }
  };

  const handleScreening = (proveedor) => {
    setScreeningModal({ open: true, proveedor });
  };

  const handleCloseScreening = () => {
    setScreeningModal({ open: false, proveedor: null });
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
        <Typography color="text.primary" sx={{ display: 'flex', alignItems: 'center' }}>
          <ListIcon sx={{ mr: 0.5 }} fontSize="inherit" />
          Proveedores
        </Typography>
      </Breadcrumbs>

      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1">
          Gestión de Proveedores
        </Typography>
        <Box>
          <Button 
            variant="contained" 
            color="primary"
            onClick={() => navigate('/crear-proveedor')}
            sx={{ mr: 1 }}
          >
            Crear Proveedor
          </Button>
          <Button 
            variant="outlined" 
            color="error"
            onClick={() => navigate('/eliminar')}
            sx={{ mr: 1 }}
          >
            Eliminar Proveedores
          </Button>
          <Button 
            variant="outlined" 
            color="secondary"
            onClick={() => navigate('/buscar-riesgo')}
          >
            Búsqueda de Riesgo
          </Button>
        </Box>
      </Box>

      {proveedores.length === 0 ? (
        <Alert severity="info">
          No hay proveedores disponibles.
        </Alert>
      ) : (
        <TableContainer sx={{ boxShadow: 2, borderRadius: 2, overflowX: 'auto' }}>
          <Table sx={{ minWidth: 650 }}>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                <TableCell sx={{ fontWeight: 'bold', minWidth: 150 }}>Razón Social</TableCell>
                <TableCell sx={{ fontWeight: 'bold', minWidth: 150 }}>Nombre Comercial</TableCell>
                <TableCell sx={{ fontWeight: 'bold', minWidth: 120 }}>ID Tributario</TableCell>
                <TableCell sx={{ fontWeight: 'bold', minWidth: 120 }}>Teléfono</TableCell>
                <TableCell sx={{ fontWeight: 'bold', minWidth: 180 }}>Email</TableCell>
                <TableCell sx={{ fontWeight: 'bold', minWidth: 200 }}>Dirección</TableCell>
                <TableCell sx={{ fontWeight: 'bold', minWidth: 100 }}>País</TableCell>
                <TableCell sx={{ fontWeight: 'bold', minWidth: 140 }}>Facturación Anual</TableCell>
                <TableCell sx={{ fontWeight: 'bold', minWidth: 120 }}>Última Edición</TableCell>
                <TableCell sx={{ fontWeight: 'bold', minWidth: 150 }}>Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {proveedores.map((proveedor) => (
                <TableRow 
                  key={proveedor.id}
                  sx={{ 
                    backgroundColor: eliminando === proveedor.id ? '#fff3e0' : 'inherit',
                    '&:hover': {
                      backgroundColor: eliminando === proveedor.id ? '#fff3e0' : '#fafafa'
                    }
                  }}
                >
                  <TableCell sx={{ maxWidth: 150, wordWrap: 'break-word' }}>
                    {proveedor.nombreLegal}
                  </TableCell>
                  <TableCell sx={{ maxWidth: 150, wordWrap: 'break-word' }}>
                    {proveedor.nombreComercial}
                  </TableCell>
                  <TableCell sx={{ fontFamily: 'monospace' }}>
                    {proveedor.idTributario}
                  </TableCell>
                  <TableCell>
                    {proveedor.telefono || '-'}
                  </TableCell>
                  <TableCell sx={{ maxWidth: 180, wordWrap: 'break-word' }}>
                    {proveedor.email || '-'}
                  </TableCell>
                  <TableCell sx={{ maxWidth: 200, wordWrap: 'break-word' }}>
                    {proveedor.direccion || '-'}
                  </TableCell>
                  <TableCell>
                    {proveedor.pais}
                  </TableCell>
                  <TableCell sx={{ fontFamily: 'monospace' }}>
                    {proveedor.facturacionAnualUsd 
                      ? `$${proveedor.facturacionAnualUsd.toLocaleString('en-US', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2
                        })}` 
                      : '-'
                    }
                  </TableCell>
                  <TableCell>
                    {new Date(proveedor.ultimaEdicion).toLocaleDateString('es-ES', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </TableCell>
                  <TableCell>
                    <Button 
                      variant="contained" 
                      color="secondary" 
                      size="small"
                      onClick={() => handleEditar(proveedor.id)}
                      sx={{ mr: 1, mb: 1 }}
                      disabled={eliminando === proveedor.id}
                    >
                      Editar
                    </Button>
                    <Button 
                      variant="contained" 
                      color="error" 
                      size="small"
                      onClick={() => handleEliminar(proveedor.id, proveedor.nombreLegal)}
                      sx={{ mr: 1, mb: 1 }}
                      disabled={eliminando === proveedor.id}
                    >
                      {eliminando === proveedor.id ? 'Eliminando...' : 'Eliminar'}
                    </Button>
                    <Button 
                      variant="contained" 
                      color="warning" 
                      size="small"
                      onClick={() => handleScreening(proveedor)}
                      disabled={eliminando === proveedor.id}
                      startIcon={<Security />}
                    >
                      Verificar Riesgo
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* Modal de Screening */}
      <ScreeningModal
        open={screeningModal.open}
        onClose={handleCloseScreening}
        proveedor={screeningModal.proveedor}
      />
    </Box>
  );
}

export default Proveedores;
