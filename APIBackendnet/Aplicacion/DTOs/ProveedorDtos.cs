using System.ComponentModel.DataAnnotations;

namespace ProyectoBackend.Application.DTOs;

public record ProveedorCrearDto(
    [Required, MaxLength(200)] string NombreLegal,         // Razón social
    [Required, MaxLength(200)] string NombreComercial,    // Nombre comercial
    [Required, RegularExpression(@"^\d{11}$")] string IdTributario,  // ID Tributario (11 dígitos)
    [Phone] string? Telefono,                             // Teléfono
    [EmailAddress] string? Email,                         // Correo electrónico
    [Url] string? UrlSitioWeb,                            // URL del sitio web
    [MaxLength(300)] string? Direccion,                   // Dirección
    [Required, MaxLength(100)] string Pais,               // País
    decimal? FacturacionAnualUsd                          // Facturación anual en USD
);

public record ProveedorActualizarDto(
    [Required, MaxLength(200)] string NombreLegal,         // Razón social
    [Required, MaxLength(200)] string NombreComercial,    // Nombre comercial
    [Required, RegularExpression(@"^\d{11}$")] string IdTributario,  // ID Tributario (11 dígitos)
    [Phone] string? Telefono,                             // Teléfono
    [EmailAddress] string? Email,                         // Correo electrónico
    [Url] string? UrlSitioWeb,                            // URL del sitio web
    [MaxLength(300)] string? Direccion,                   // Dirección
    [Required, MaxLength(100)] string Pais,               // País
    decimal? FacturacionAnualUsd                          // Facturación anual en USD
);
