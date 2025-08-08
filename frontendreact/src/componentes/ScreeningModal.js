import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Checkbox,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Box,
  CircularProgress,
  Alert
} from '@mui/material';
import { Search, Close } from '@mui/icons-material';
import api from '../configuracion/axios';

const ScreeningModal = ({ open, onClose, proveedor }) => {
  const [selectedSources, setSelectedSources] = useState([]);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  const sources = [
    { value: 'worldbank', label: 'World Bank' },
    { value: 'ofac', label: 'OFAC' },
    { value: 'offshoreleaks', label: 'Offshore Leaks' }
  ];

  const handleSourceChange = (event) => {
    const value = event.target.value;
    setSelectedSources(typeof value === 'string' ? value.split(',') : value);
  };

  const handleScreening = async () => {
    if (selectedSources.length === 0) {
      setError('Debe seleccionar al menos una fuente');
      return;
    }

    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const response = await api.get('/screening', {
        params: {
          nombre: proveedor.nombreLegal,
          fuentes: selectedSources
        },
        headers: {
          'X-API-KEY': 'CLAVE-SEGURA-API-123'
        }
      });

      setResults(response.data);
    } catch (error) {
      console.error('Error en verificación:', error);
      setError('Error al realizar la verificación. Por favor, inténtalo de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setSelectedSources([]);
    setResults(null);
    setError(null);
    onClose();
  };

  const renderResults = () => {
    if (!results || !results.items) return null;

    return results.items.map((result, index) => (
      <Box key={index} style={{ marginBottom: '20px' }}>
        <Typography variant="h6" style={{ marginBottom: '10px', color: '#1976d2' }}>
          {result.fuente} - {result.total_resultados} resultados
        </Typography>
        
        {result.coincidencias && result.coincidencias.length > 0 ? (
          <TableContainer component={Paper} style={{ marginBottom: '10px' }}>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Razón Social</TableCell>
                  <TableCell>País</TableCell>
                  <TableCell>Detalles</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {result.coincidencias.map((coincidencia, idx) => (
                  <TableRow key={idx}>
                    <TableCell style={{ maxWidth: 200 }}>
                      {coincidencia['Razon Social'] || '-'}
                    </TableCell>
                    <TableCell>
                      {coincidencia['Pais'] || '-'}
                    </TableCell>
                    <TableCell>
                      {result.fuente === 'World Bank' && (coincidencia['Motivo'] || '-')}
                      {result.fuente === 'OFAC' && (coincidencia['Tipo'] || '-')}
                      {result.fuente === 'Offshore Leaks' && (coincidencia['Jurisdiccion'] || '-')}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <Alert severity="info" style={{ marginBottom: '10px' }}>
            No se encontraron coincidencias en {result.fuente}
          </Alert>
        )}
      </Box>
    ));
  };

  return (
    <Dialog 
      open={open} 
      onClose={handleClose}
      maxWidth="md"
      fullWidth
    >
      <DialogTitle style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h6">
          Verificación de Riesgo - {proveedor?.nombreLegal}
        </Typography>
        <Button onClick={handleClose} startIcon={<Close />}>
          Cerrar
        </Button>
      </DialogTitle>

      <DialogContent>
        <Box style={{ marginBottom: '20px' }}>
          <Typography variant="subtitle1" style={{ marginBottom: '10px' }}>
            Seleccione las fuentes para la verificación:
          </Typography>
          
          <FormControl fullWidth>
            <InputLabel>Fuentes de búsqueda</InputLabel>
            <Select
              multiple
              value={selectedSources}
              onChange={handleSourceChange}
              label="Fuentes de búsqueda"
            >
              {sources.map((source) => (
                <MenuItem key={source.value} value={source.value}>
                  <Checkbox checked={selectedSources.indexOf(source.value) > -1} />
                  {source.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Button
            variant="contained"
            onClick={handleScreening}
            disabled={loading || selectedSources.length === 0}
            startIcon={loading ? <CircularProgress size={20} /> : <Search />}
            style={{ marginTop: '10px' }}
          >
            {loading ? 'Buscando...' : 'Ejecutar Verificación'}
          </Button>
        </Box>

        {error && (
          <Alert severity="error" style={{ marginBottom: '10px' }}>
            {error}
          </Alert>
        )}

        {results && (
          <Box>
            <Typography variant="h6" style={{ marginBottom: '10px' }}>
              Resultados de la Verificación ({results.totalHits} coincidencias totales)
            </Typography>
            {renderResults()}
          </Box>
        )}
      </DialogContent>

      <DialogActions>
        <Button onClick={handleClose} color="primary">
          Cerrar
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ScreeningModal;
