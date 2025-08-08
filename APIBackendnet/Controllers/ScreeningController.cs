using ProyectoBackend.Aplicacion.Servicios;
using Microsoft.AspNetCore.Mvc;

namespace ProyectoBackend.Controllers;

[ApiController]
[Route("api/screening")]
public class ScreeningController : ControllerBase
{
    private readonly ServicioScreening _servicio;

    public ScreeningController(ServicioScreening servicio)
    {
        _servicio = servicio;
    }

    [HttpGet]
    public async Task<IActionResult> ObtenerResultados([FromQuery] string nombre, [FromQuery] string[] fuentes)
    {
        if (string.IsNullOrWhiteSpace(nombre)) return BadRequest(new { mensaje = "El nombre es obligatorio" });
        if (fuentes == null || fuentes.Length == 0) return BadRequest(new { mensaje = "Debe seleccionar al menos una fuente" });

        var resultado = await _servicio.EjecutarAsync(nombre, fuentes, HttpContext.RequestAborted);
        return Ok(resultado);
    }
}
