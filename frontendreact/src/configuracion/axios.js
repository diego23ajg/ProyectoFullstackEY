// src/configuracion/axios.js
import axios from 'axios';

// Configuración de Axios
const api = axios.create({
  baseURL: 'http://localhost:5264/api',  // URL base de tu API .NET
  timeout: 10000,  // Timeout de 10 segundos
  headers: {
    'Content-Type': 'application/json',
    'X-API-KEY': 'CLAVE-SEGURA-API-123',  // Aquí se agrega la clave de la API
  },
});

export default api;
