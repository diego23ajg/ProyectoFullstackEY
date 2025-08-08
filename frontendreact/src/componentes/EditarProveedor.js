// src/componentes/EditarProveedor.js
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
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
import { Home, List as ListIcon, Edit } from '@mui/icons-material';

const EditarProveedor = () => {
  const [proveedor, setProveedor] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState({});
  const { id } = useParams();
  const navigate = useNavigate();

  // Lista de países
  const paises = [
    'Peru', 'Argentina', 'Bolivia', 'Brasil', 'Chile', 'Colombia', 
    'Ecuador', 'Guyana', 'Paraguay', 'Surinam', 'Uruguay', 'Venezuela',
    'Mexico', 'Estados Unidos', 'Canada', 'España', 'Francia', 'Alemania',
    'Italia', 'Reino Unido', 'China', 'Japon', 'India', 'Australia'
  ];

  // Cargamos los datos del proveedor cuando se monta el componente
  useEffect(() => {
    setLoading(true);
    api.get(`/proveedores/${id}`, {
      headers: {
        'X-API-KEY': 'CLAVE-SEGURA-API-123',  // Aquí se pasa la clave de la API
      }
    })
      .then((response) => {
        setProveedor(response.data);  // Establecemos los datos del proveedor en el estado
        setError(null);
      })
      .catch((error) => {
        console.error('Error al obtener los datos del proveedor:', error);
        setError('Error al cargar los datos del proveedor');
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);  // Se vuelve a ejecutar cuando el id cambia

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

  // Función para manejar el envío del formulario
  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);
    setSuccess(false);

    if (!validarFormulario()) {
      setError('Por favor, corrija los errores en el formulario');
      return;
    }

    setSaving(true);

    try {
      const datosActualizacion = {
        nombreLegal: proveedor.nombreLegal,
        nombreComercial: proveedor.nombreComercial,
        idTributario: proveedor.idTributario,
        telefono: proveedor.telefono,
        email: proveedor.email,
        urlSitioWeb: proveedor.urlSitioWeb,
        direccion: proveedor.direccion,
        pais: proveedor.pais,
        facturacionAnualUsd: proveedor.facturacionAnualUsd ? parseFloat(proveedor.facturacionAnualUsd) : null
      };

      await api.put(`/proveedores/${id}`, datosActualizacion, {
        headers: {
          'X-API-KEY': 'CLAVE-SEGURA-API-123',
        }
      });

      setSuccess(true);
      setTimeout(() => {
        navigate('/proveedores');
      }, 2000);
    } catch (error) {
      console.error('Error al actualizar el proveedor:', error);
      if (error.response?.data?.mensaje) {
        setError(error.response.data.mensaje);
      } else {
        setError('Error al actualizar el proveedor. Por favor, inténtalo de nuevo.');
      }
    } finally {
      setSaving(false);
    }
  };

  const validarFormulario = () => {
    const camposObligatorios = ['nombreLegal', 'nombreComercial', 'idTributario', 'pais'];
    let esValido = true;

    camposObligatorios.forEach(campo => {
      if (!validarCampo(campo, proveedor[campo])) {
        esValido = false;
      }
    });

    // Validar campos opcionales
    if (proveedor.telefono && !validarCampo('telefono', proveedor.telefono)) {
      esValido = false;
    }
    if (proveedor.email && !validarCampo('email', proveedor.email)) {
      esValido = false;
    }
    if (proveedor.urlSitioWeb && !validarCampo('urlSitioWeb', proveedor.urlSitioWeb)) {
      esValido = false;
    }
    if (proveedor.direccion && !validarCampo('direccion', proveedor.direccion)) {
      esValido = false;
    }
    if (proveedor.facturacionAnualUsd && !validarCampo('facturacionAnualUsd', proveedor.facturacionAnualUsd)) {
      esValido = false;
    }

    return esValido;
  };

  // Función para manejar los cambios en los inputs
  const handleChange = (event) => {
    const { name, value } = event.target;
    setProveedor({
      ...proveedor,
      [name]: value,
    });
    validarCampo(name, value);
  };

  // Si está cargando, mostramos un mensaje de carga
  if (loading && !proveedor) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '200px' }}>
        <Typography>Cargando...</Typography>
      </Box>
    );
  }

  // Si hay error al cargar
  if (error && !proveedor) {
    return (
      <Box sx={{ padding: '20px' }}>
        <Typography color="error">Error: {error}</Typography>
      </Box>
    );
  }

  // Si no hay datos del proveedor aún, mostramos un mensaje de carga
  if (!proveedor) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '200px' }}>
        <Typography>Cargando...</Typography>
      </Box>
    );
  }

  return (
    <Box>
      {}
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
          <Edit sx={{ mr: 0.5 }} fontSize="inherit" />
          Editar Proveedor
        </Typography>
      </Breadcrumbs>

      <Paper elevation={3} sx={{ p: 4, maxWidth: '800px', margin: '0 auto' }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Editar Proveedor
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {success && (
          <Alert severity="success" sx={{ mb: 2 }}>
            Proveedor actualizado exitosamente. Redirigiendo...
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 3 }}>
            {/* Razón Social */}
            <TextField
              fullWidth
              label="Razón Social *"
              name="nombreLegal"
              value={proveedor.nombreLegal}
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
              value={proveedor.nombreComercial}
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
              value={proveedor.idTributario}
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
              value={proveedor.telefono || ''}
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
              value={proveedor.email || ''}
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
              value={proveedor.urlSitioWeb || ''}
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
                value={proveedor.pais}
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
              value={proveedor.direccion || ''}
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
              value={proveedor.facturacionAnualUsd || ''}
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
              disabled={saving}
              startIcon={saving ? <CircularProgress size={20} /> : null}
            >
              {saving ? 'Guardando...' : 'Guardar Cambios'}
            </Button>
            
            <Button
              variant="outlined"
              onClick={() => navigate('/proveedores')}
              disabled={saving}
            >
              Cancelar
            </Button>
          </Box>
        </form>
      </Paper>
    </Box>
  );
};

export default EditarProveedor;
