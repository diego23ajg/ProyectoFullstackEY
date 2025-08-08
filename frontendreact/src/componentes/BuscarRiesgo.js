
import React, { useState } from 'react';
import { Button, Container, TextField, Box, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import api from '../configuracion/axios';

const BuscarRiesgo = () => {
  const [nombreEmpresa, setNombreEmpresa] = useState('');
  const [resultados, setResultados] = useState('');
  const [cargando, setCargando] = useState(false);
  const navigate = useNavigate();

  const buscarRiesgo = async (source) => {
    if (!nombreEmpresa.trim()) {
      alert('Por favor ingrese el nombre de la empresa');
      return;
    }

    setCargando(true);
    setResultados('Cargando...');

    try {
      // Usar la API .NET que se comunica con FastAPI
      const response = await api.get(`/scrape/${source}`, {
        params: { entity: nombreEmpresa }
      });
      
      if (response.data.coincidencias && response.data.coincidencias.length > 0) {
        const resultadosTexto = response.data.coincidencias.map((resultado, index) => 
          `${index + 1}. ${resultado.RazonSocial} - ${resultado.Pais}`
        ).join('\n');
        setResultados(resultadosTexto);
      } else {
        setResultados('No se encontraron coincidencias');
      }
    } catch (error) {
      console.error('Error al buscar riesgo:', error);
      setResultados('Error al buscar. Por favor, inténtalo de nuevo.');
    } finally {
      setCargando(false);
    }
  };

  return (
    <Container>
      <Button variant="outlined" onClick={() => navigate(-1)} style={{ marginBottom: '20px' }}>
        Retroceder
      </Button>
      
      <h1>Buscar Riesgo</h1>
      
      <TextField
        label="Nombre de la Empresa"
        value={nombreEmpresa}
        onChange={(e) => setNombreEmpresa(e.target.value)}
        fullWidth
        style={{ marginBottom: '20px' }}
      />
      
      <Box style={{ marginBottom: '20px' }}>
        <Button variant="contained" color="primary" onClick={() => buscarRiesgo('worldbank')} style={{ marginRight: '10px' }}>
          Buscar en World Bank
        </Button>
        <Button variant="contained" color="secondary" onClick={() => buscarRiesgo('ofac')} style={{ marginRight: '10px' }}>
          Buscar en OFAC
        </Button>
        <Button variant="contained" color="default" onClick={() => buscarRiesgo('offshoreleaks')}>
          BÚSQUEDA EN OFFSHORE LEAKS
        </Button>
      </Box>
      
      <TextField
        label="Resultados"
        value={resultados}
        multiline
        rows={10}
        fullWidth
        variant="outlined"
        disabled={cargando}
        style={{ marginTop: '20px' }}
      />
    </Container>
  );
};

export default BuscarRiesgo;
