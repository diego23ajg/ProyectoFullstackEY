using System.ComponentModel.DataAnnotations;

namespace ProyectoBackend.Domain.Entidades;

public class Proveedor
{
    public Guid Id { get; set; }

    [Required, MaxLength(200)]
    public string NombreLegal { get; set; } = default!;         // Razón social

    [Required, MaxLength(200)]
    public string NombreComercial { get; set; } = default!;     // Nombre comercial

    [Required, RegularExpression(@"^\d{11}$")]
    public string IdTributario { get; set; } = default!;        // 11 dígitos

    [Phone]
    public string? Telefono { get; set; }                       // Teléfono

    [EmailAddress]
    public string? Email { get; set; }                           // Correo electrónico

    [Url]
    public string? UrlSitioWeb { get; set; }                     // URL del sitio web

    [MaxLength(300)]
    public string? Direccion { get; set; }                       // Dirección

    [Required, MaxLength(100)]
    public string Pais { get; set; } = "Peru";                  // País (con select en el front)

    public decimal? FacturacionAnualUsd { get; set; }           // Facturación anual en USD (formato contable en el front)

    public DateTime UltimaEdicion { get; set; } = DateTime.UtcNow;  // Fecha de última edición
}
