using System.Text.RegularExpressions;
using ProyectoBackend.Application.DTOs;

namespace ProyectoBackend.Aplicacion.Servicios;

public class ValidacionService
{
    public static (bool EsValido, List<string> Errores) ValidarProveedor(ProveedorCrearDto dto)
    {
        var errores = new List<string>();

        // Validar Razón Social
        if (string.IsNullOrWhiteSpace(dto.NombreLegal))
        {
            errores.Add("La razón social es obligatoria");
        }
        else if (dto.NombreLegal.Length > 200)
        {
            errores.Add("La razón social no puede exceder 200 caracteres");
        }

        // Validar Nombre Comercial
        if (string.IsNullOrWhiteSpace(dto.NombreComercial))
        {
            errores.Add("El nombre comercial es obligatorio");
        }
        else if (dto.NombreComercial.Length > 200)
        {
            errores.Add("El nombre comercial no puede exceder 200 caracteres");
        }

        // Validar ID Tributario (11 dígitos)
        if (string.IsNullOrWhiteSpace(dto.IdTributario))
        {
            errores.Add("El ID tributario es obligatorio");
        }
        else if (!Regex.IsMatch(dto.IdTributario, @"^\d{11}$"))
        {
            errores.Add("El ID tributario debe tener exactamente 11 dígitos");
        }

        // Validar Teléfono (opcional)
        if (!string.IsNullOrWhiteSpace(dto.Telefono))
        {
            if (!Regex.IsMatch(dto.Telefono, @"^[\+]?[0-9\s\-\(\)]{7,15}$"))
            {
                errores.Add("Ingrese un número de teléfono válido");
            }
        }

        // Validar Email (opcional)
        if (!string.IsNullOrWhiteSpace(dto.Email))
        {
            if (!Regex.IsMatch(dto.Email, @"^[^\s@]+@[^\s@]+\.[^\s@]+$"))
            {
                errores.Add("Ingrese un correo electrónico válido");
            }
        }

        // Validar URL del sitio web (opcional)
        if (!string.IsNullOrWhiteSpace(dto.UrlSitioWeb))
        {
            if (!Uri.TryCreate(dto.UrlSitioWeb, UriKind.Absolute, out _) || 
                !(dto.UrlSitioWeb.StartsWith("http://") || dto.UrlSitioWeb.StartsWith("https://")))
            {
                errores.Add("Ingrese una URL válida (debe comenzar con http:// o https://)");
            }
        }

        // Validar Dirección (opcional)
        if (!string.IsNullOrWhiteSpace(dto.Direccion) && dto.Direccion.Length > 300)
        {
            errores.Add("La dirección no puede exceder 300 caracteres");
        }

        // Validar País
        if (string.IsNullOrWhiteSpace(dto.Pais))
        {
            errores.Add("El país es obligatorio");
        }
        else if (dto.Pais.Length > 100)
        {
            errores.Add("El país no puede exceder 100 caracteres");
        }

        // Validar Facturación Anual (opcional)
        if (dto.FacturacionAnualUsd.HasValue && dto.FacturacionAnualUsd.Value < 0)
        {
            errores.Add("La facturación debe ser un número positivo");
        }

        return (errores.Count == 0, errores);
    }

    public static (bool EsValido, List<string> Errores) ValidarProveedorActualizacion(ProveedorActualizarDto dto)
    {
        var errores = new List<string>();

        // Validar Razón Social
        if (string.IsNullOrWhiteSpace(dto.NombreLegal))
        {
            errores.Add("La razón social es obligatoria");
        }
        else if (dto.NombreLegal.Length > 200)
        {
            errores.Add("La razón social no puede exceder 200 caracteres");
        }

        // Validar Nombre Comercial
        if (string.IsNullOrWhiteSpace(dto.NombreComercial))
        {
            errores.Add("El nombre comercial es obligatorio");
        }
        else if (dto.NombreComercial.Length > 200)
        {
            errores.Add("El nombre comercial no puede exceder 200 caracteres");
        }

        // Validar ID Tributario (11 dígitos)
        if (string.IsNullOrWhiteSpace(dto.IdTributario))
        {
            errores.Add("El ID tributario es obligatorio");
        }
        else if (!Regex.IsMatch(dto.IdTributario, @"^\d{11}$"))
        {
            errores.Add("El ID tributario debe tener exactamente 11 dígitos");
        }

        // Validar Teléfono (opcional)
        if (!string.IsNullOrWhiteSpace(dto.Telefono))
        {
            if (!Regex.IsMatch(dto.Telefono, @"^[\+]?[0-9\s\-\(\)]{7,15}$"))
            {
                errores.Add("Ingrese un número de teléfono válido");
            }
        }

        // Validar Email (opcional)
        if (!string.IsNullOrWhiteSpace(dto.Email))
        {
            if (!Regex.IsMatch(dto.Email, @"^[^\s@]+@[^\s@]+\.[^\s@]+$"))
            {
                errores.Add("Ingrese un correo electrónico válido");
            }
        }

        // Validar URL del sitio web (opcional)
        if (!string.IsNullOrWhiteSpace(dto.UrlSitioWeb))
        {
            if (!Uri.TryCreate(dto.UrlSitioWeb, UriKind.Absolute, out _) || 
                !(dto.UrlSitioWeb.StartsWith("http://") || dto.UrlSitioWeb.StartsWith("https://")))
            {
                errores.Add("Ingrese una URL válida (debe comenzar con http:// o https://)");
            }
        }

        // Validar Dirección (opcional)
        if (!string.IsNullOrWhiteSpace(dto.Direccion) && dto.Direccion.Length > 300)
        {
            errores.Add("La dirección no puede exceder 300 caracteres");
        }

        // Validar País
        if (string.IsNullOrWhiteSpace(dto.Pais))
        {
            errores.Add("El país es obligatorio");
        }
        else if (dto.Pais.Length > 100)
        {
            errores.Add("El país no puede exceder 100 caracteres");
        }

        // Validar Facturación Anual (opcional)
        if (dto.FacturacionAnualUsd.HasValue && dto.FacturacionAnualUsd.Value < 0)
        {
            errores.Add("La facturación debe ser un número positivo");
        }

        return (errores.Count == 0, errores);
    }
}
