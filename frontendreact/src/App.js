// src/App.js
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { Button, Container, Typography, Box, Card, CardContent, Grid, AppBar, Toolbar } from '@mui/material';
import Proveedores from './componentes/Proveedores';
import EditarProveedor from './componentes/EditarProveedor';
import EliminarProveedor from './componentes/EliminarProveedor';
import BuscarRiesgo from './componentes/BuscarRiesgo';
import CrearProveedor from './componentes/CrearProveedor';

function App() {
  return (
    <Router>
      <AppBar position="static" sx={{ backgroundColor: '#1976d2' }}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Sistema de Gestión de Proveedores
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/proveedores" element={<Proveedores />} />
          <Route path="/crear-proveedor" element={<CrearProveedor />} />
          <Route path="/editar/:id" element={<EditarProveedor />} />
          <Route path="/eliminar" element={<EliminarProveedor />} />
          <Route path="/buscar-riesgo" element={<BuscarRiesgo />} />
        </Routes>
      </Container>
    </Router>
  );
}

// Componente de la página principal
const HomePage = () => {
  const menuItems = [
    {
      title: 'Gestión de Proveedores',
      description: 'Ver, editar y eliminar proveedores del sistema',
      path: '/proveedores',
      color: '#1976d2'
    },
    {
      title: 'Eliminar Proveedores',
      description: 'Acceso directo para eliminar proveedores',
      path: '/eliminar',
      color: '#d32f2f'
    },
    {
      title: 'BÚSQUEDA EN OFFSHORE LEAKS',
      description: 'Buscar información de riesgo de proveedores',
      path: '/buscar-riesgo',
      color: '#388e3c'
    }
  ];

  return (
    <Box>
      <Typography variant="h3" component="h1" gutterBottom align="center" sx={{ mb: 4 }}>
        Bienvenido al Sistema de Proveedores
      </Typography>
      
      <Typography variant="h6" component="p" align="center" color="text.secondary" sx={{ mb: 6 }}>
        Selecciona una opción para comenzar
      </Typography>

      <Grid container spacing={3}>
        {menuItems.map((item, index) => (
          <Grid item xs={12} md={4} key={index}>
            <Card 
              sx={{ 
                height: '100%', 
                display: 'flex', 
                flexDirection: 'column',
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: 4
                }
              }}
            >
              <CardContent sx={{ flexGrow: 1, textAlign: 'center' }}>
                <Typography variant="h5" component="h2" gutterBottom sx={{ color: item.color }}>
                  {item.title}
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                  {item.description}
                </Typography>
                <Button 
                  variant="contained" 
                  size="large"
                  sx={{ 
                    backgroundColor: item.color,
                    '&:hover': {
                      backgroundColor: item.color,
                      opacity: 0.9
                    }
                  }}
                  onClick={() => window.location.href = item.path}
                >
                  Acceder
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default App;
