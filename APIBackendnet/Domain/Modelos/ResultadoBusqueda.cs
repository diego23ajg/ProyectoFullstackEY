using System.Collections.Generic;
using System.Text.Json.Serialization;

namespace ProyectoBackend.Domain.Modelos;

public class ResultadoBusqueda
{
    [JsonPropertyName("fuente")]  
    public string? Fuente { get; set; } = string.Empty;  

    [JsonPropertyName("total_resultados")] 
    public int TotalResultados { get; set; }

    [JsonPropertyName("coincidencias")]  
    public List<Coincidencia>? Coincidencias { get; set; }
}

public class Coincidencia
{
    [JsonPropertyName("Razon Social")]
        public string? RazonSocial { get; set; }

        [JsonPropertyName("Direccion")]
        public string? Direccion { get; set; }

        [JsonPropertyName("Pais")]
        public string? Pais { get; set; }

        [JsonPropertyName("Desde")]
        public string? Desde { get; set; }

        [JsonPropertyName("Hasta")]
        public string? Hasta { get; set; }

        [JsonPropertyName("Motivo")]
        public string? Motivo { get; set; }

        // Propiedades adicionales específicas para ciertos servicios
        [JsonPropertyName("Tipo")]
        public string? Tipo { get; set; }

        [JsonPropertyName("Programa")]
        public string? Programa { get; set; }

        [JsonPropertyName("Lista")]
        public string? Lista { get; set; }

        [JsonPropertyName("Score")]
        public string? Score { get; set; }

        [JsonPropertyName("Jurisdiccion")]
        public string? Jurisdiccion { get; set; }

        [JsonPropertyName("Fuente")]
        public string? Fuente { get; set; }
}
