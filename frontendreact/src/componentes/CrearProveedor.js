
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../configuracion/axios';
import { 
  Breadcrumbs, 
  Link, 
  Typography, 
  Box, 
  TextField, 
  Button, 
  Alert, 
  FormControl, 
  InputLabel, 
  Select, 
  MenuItem,
  CircularProgress,
  Paper
} from '@mui/material';
import { Home, List as ListIcon, Add } from '@mui/icons-material';

const CrearProveedor = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    nombreLegal: '',
    nombreComercial: '',
    idTributario: '',
    telefono: '',
    email: '',
    urlSitioWeb: '',
    direccion: '',
    pais: 'Peru',
    facturacionAnualUsd: ''
  });
  const [errors, setErrors] = useState({});

  // Lista de países
  const paises = [
    'Peru', 'Argentina', 'Bolivia', 'Brasil', 'Chile', 'Colombia', 
    'Ecuador', 'Guyana', 'Paraguay', 'Surinam', 'Uruguay', 'Venezuela',
    'Mexico', 'Estados Unidos', 'Canada', 'España', 'Francia', 'Alemania',
    'Italia', 'Reino Unido', 'China', 'Japon', 'India', 'Australia'
  ];

  // Validaciones
  const validarCampo = (nombre, valor) => {
    const nuevosErrores = { ...errors };

    switch (nombre) {
      case 'nombreLegal':
        if (!valor.trim()) {
          nuevosErrores[nombre] = 'La razón social es obligatoria';
        } else if (valor.length > 200) {
          nuevosErrores[nombre] = 'La razón social no puede exceder 200 caracteres';
        } else {
          delete nuevosErrores[nombre];
        }
        break;

      case 'nombreComercial':
        if (!valor.trim()) {
          nuevosErrores[nombre] = 'El nombre comercial es obligatorio';
        } else if (valor.length > 200) {
          nuevosErrores[nombre] = 'El nombre comercial no puede exceder 200 caracteres';
        } else {
          delete nuevosErrores[nombre];
        }
        break;

      case 'idTributario':
        if (!valor.trim()) {
          nuevosErrores[nombre] = 'El ID tributario es obligatorio';
        } else if (!/^\d{11}$/.test(valor)) {
          nuevosErrores[nombre] = 'El ID tributario debe tener exactamente 11 dígitos';
        } else {
          delete nuevosErrores[nombre];
        }
        break;

      case 'telefono':
        if (valor && !/^[\+]?[0-9\s\-\(\)]{7,15}$/.test(valor)) {
          nuevosErrores[nombre] = 'Ingrese un número de teléfono válido';
        } else {
          delete nuevosErrores[nombre];
        }
        break;

      case 'email':
        if (valor && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor)) {
          nuevosErrores[nombre] = 'Ingrese un correo electrónico válido';
        } else {
          delete nuevosErrores[nombre];
        }
        break;

      case 'urlSitioWeb':
        if (valor && !/^https?:\/\/.+/.test(valor)) {
          nuevosErrores[nombre] = 'Ingrese una URL válida (debe comenzar con http:// o https://)';
        } else {
          delete nuevosErrores[nombre];
        }
        break;

      case 'direccion':
        if (valor && valor.length > 300) {
          nuevosErrores[nombre] = 'La dirección no puede exceder 300 caracteres';
        } else {
          delete nuevosErrores[nombre];
        }
        break;

      case 'pais':
        if (!valor.trim()) {
          nuevosErrores[nombre] = 'El país es obligatorio';
        } else {
          delete nuevosErrores[nombre];
        }
        break;

      case 'facturacionAnualUsd':
        if (valor && (isNaN(valor) || parseFloat(valor) < 0)) {
          nuevosErrores[nombre] = 'La facturación debe ser un número positivo';
        } else {
          delete nuevosErrores[nombre];
        }
        break;

      default:
        break;
    }

    setErrors(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    validarCampo(name, value);
  };

  const validarFormulario = () => {
    const camposObligatorios = ['nombreLegal', 'nombreComercial', 'idTributario', 'pais'];
    let esValido = true;

    camposObligatorios.forEach(campo => {
      if (!validarCampo(campo, formData[campo])) {
        esValido = false;
      }
    });

    // Validar campos opcionales
    if (formData.telefono && !validarCampo('telefono', formData.telefono)) {
      esValido = false;
    }
    if (formData.email && !validarCampo('email', formData.email)) {
      esValido = false;
    }
    if (formData.urlSitioWeb && !validarCampo('urlSitioWeb', formData.urlSitioWeb)) {
      esValido = false;
    }
    if (formData.direccion && !validarCampo('direccion', formData.direccion)) {
      esValido = false;
    }
    if (formData.facturacionAnualUsd && !validarCampo('facturacionAnualUsd', formData.facturacionAnualUsd)) {
      esValido = false;
    }

    return esValido;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);
    setSuccess(false);

    if (!validarFormulario()) {
      setError('Por favor, corrija los errores en el formulario');
      return;
    }

    setLoading(true);

    try {
      const datosEnvio = {
        ...formData,
        facturacionAnualUsd: formData.facturacionAnualUsd ? parseFloat(formData.facturacionAnualUsd) : null
      };

      await api.post('/proveedores', datosEnvio, {
        headers: {
          'X-API-KEY': 'CLAVE-SEGURA-API-123',
        }
      });

      setSuccess(true);
      setTimeout(() => {
        navigate('/proveedores');
      }, 2000);
    } catch (error) {
      console.error('Error al crear el proveedor:', error);
      if (error.response?.data?.mensaje) {
        setError(error.response.data.mensaje);
      } else {
        setError('Error al crear el proveedor. Por favor, inténtalo de nuevo.');
      }
    } finally {
      setLoading(false);
    }
  };

  const formatearFacturacion = (valor) => {
    if (!valor) return '';
    const numero = parseFloat(valor);
    if (isNaN(numero)) return valor;
    return numero.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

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
          <Add sx={{ mr: 0.5 }} fontSize="inherit" />
          Crear Proveedor
        </Typography>
      </Breadcrumbs>

      <Paper elevation={3} sx={{ p: 4, maxWidth: '800px', margin: '0 auto' }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Crear Nuevo Proveedor
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {success && (
          <Alert severity="success" sx={{ mb: 2 }}>
            Proveedor creado exitosamente. Redirigiendo...
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 3 }}>
            {/* Razón Social */}
            <TextField
              fullWidth
              label="Razón Social *"
              name="nombreLegal"
              value={formData.nombreLegal}
              onChange={handleChange}
              error={!!errors.nombreLegal}
              helperText={errors.nombreLegal}
              required
              sx={{ gridColumn: 'span 2' }}
            />

            {/* Nombre Comercial */}
            <TextField
              fullWidth
              label="Nombre Comercial *"
              name="nombreComercial"
              value={formData.nombreComercial}
              onChange={handleChange}
              error={!!errors.nombreComercial}
              helperText={errors.nombreComercial}
              required
              sx={{ gridColumn: 'span 2' }}
            />

            {/* ID Tributario */}
            <TextField
              fullWidth
              label="ID Tributario (11 dígitos) *"
              name="idTributario"
              value={formData.idTributario}
              onChange={handleChange}
              error={!!errors.idTributario}
              helperText={errors.idTributario}
              required
              inputProps={{ maxLength: 11 }}
            />

            {/* Teléfono */}
            <TextField
              fullWidth
              label="Teléfono"
              name="telefono"
              value={formData.telefono}
              onChange={handleChange}
              error={!!errors.telefono}
              helperText={errors.telefono}
              placeholder="+51 123 456 789"
            />

            {/* Email */}
            <TextField
              fullWidth
              label="Correo Electrónico"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              error={!!errors.email}
              helperText={errors.email}
              placeholder="ejemplo@empresa.com"
            />

            {/* Sitio Web */}
            <TextField
              fullWidth
              label="Sitio Web"
              name="urlSitioWeb"
              value={formData.urlSitioWeb}
              onChange={handleChange}
              error={!!errors.urlSitioWeb}
              helperText={errors.urlSitioWeb}
              placeholder="https://www.ejemplo.com"
            />

            {/* País */}
            <FormControl fullWidth required error={!!errors.pais}>
              <InputLabel>País *</InputLabel>
              <Select
                name="pais"
                value={formData.pais}
                onChange={handleChange}
                label="País *"
              >
                {paises.map((pais) => (
                  <MenuItem key={pais} value={pais}>
                    {pais}
                  </MenuItem>
                ))}
              </Select>
              {errors.pais && (
                <Typography variant="caption" color="error" sx={{ mt: 0.5 }}>
                  {errors.pais}
                </Typography>
              )}
            </FormControl>

            {/* Dirección */}
            <TextField
              fullWidth
              label="Dirección Física"
              name="direccion"
              value={formData.direccion}
              onChange={handleChange}
              error={!!errors.direccion}
              helperText={errors.direccion}
              multiline
              rows={2}
              sx={{ gridColumn: 'span 2' }}
            />

            {/* Facturación Anual */}
            <TextField
              fullWidth
              label="Facturación Anual (USD)"
              name="facturacionAnualUsd"
              value={formData.facturacionAnualUsd}
              onChange={handleChange}
              error={!!errors.facturacionAnualUsd}
              helperText={errors.facturacionAnualUsd}
              placeholder="0.00"
              inputProps={{ step: "0.01", min: "0" }}
            />
          </Box>

          <Box sx={{ display: 'flex', gap: 2, mt: 4 }}>
            <Button
              type="submit"
              variant="contained"
              disabled={loading}
              startIcon={loading ? <CircularProgress size={20} /> : null}
            >
              {loading ? 'Creando...' : 'Crear Proveedor'}
            </Button>
            
            <Button
              variant="outlined"
              onClick={() => navigate('/proveedores')}
              disabled={loading}
            >
              Cancelar
            </Button>
          </Box>
        </form>
      </Paper>
    </Box>
  );
};

export default CrearProveedor;
