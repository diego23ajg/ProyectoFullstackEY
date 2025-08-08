using ProyectoBackend.Application.DTOs;
using ProyectoBackend.Infrastructure.Persistencia;
using ProyectoBackend.Domain.Entidades;
using ProyectoBackend.Aplicacion.Servicios;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ProyectoBackend.Controllers;

[ApiController]
[Route("api/proveedores")]
public class ProveedoresController : ControllerBase
{
    private readonly AppDbContext _db;

    public ProveedoresController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<IActionResult> ObtenerProveedores([FromQuery] int pagina = 1, [FromQuery] int tamanoPagina = 10)
    {
        var query = _db.Proveedores.OrderByDescending(p => p.UltimaEdicion);
        var total = await query.CountAsync();
        var items = await query.Skip((pagina - 1) * tamanoPagina).Take(tamanoPagina).ToListAsync();
        return Ok(new { total, items });
    }

    // Método para obtener un proveedor por Id
    [HttpGet("{id}")]
    public async Task<IActionResult> ObtenerProveedorPorId(Guid id)
    {
        var proveedor = await _db.Proveedores.FindAsync(id);
        if (proveedor == null)
            return NotFound(new { mensaje = "Proveedor no encontrado" });
        return Ok(proveedor);
    }

    [HttpPost]
    public async Task<IActionResult> CrearProveedor([FromBody] ProveedorCrearDto dto)
    {
        // Validar el DTO
        var (esValido, errores) = ValidacionService.ValidarProveedor(dto);
        if (!esValido)
        {
            return BadRequest(new { mensaje = "Datos de entrada inválidos", errores });
        }

        // Verificar si ya existe un proveedor con el mismo ID tributario
        var proveedorExistente = await _db.Proveedores.FirstOrDefaultAsync(p => p.IdTributario == dto.IdTributario);
        if (proveedorExistente != null)
        {
            return BadRequest(new { mensaje = "Ya existe un proveedor con el ID tributario proporcionado" });
        }

        var proveedor = new Proveedor
        {
            NombreLegal = dto.NombreLegal.Trim(),
            NombreComercial = dto.NombreComercial.Trim(),
            IdTributario = dto.IdTributario.Trim(),
            Telefono = dto.Telefono?.Trim(),
            Email = dto.Email?.Trim(),
            UrlSitioWeb = dto.UrlSitioWeb?.Trim(),
            Direccion = dto.Direccion?.Trim(),
            Pais = dto.Pais.Trim(),
            FacturacionAnualUsd = dto.FacturacionAnualUsd,
            UltimaEdicion = DateTime.UtcNow
        };

        try
        {
            _db.Proveedores.Add(proveedor);
            await _db.SaveChangesAsync();
            return CreatedAtAction(nameof(ObtenerProveedorPorId), new { id = proveedor.Id }, proveedor);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { mensaje = "Error interno del servidor al crear el proveedor", error = ex.Message });
        }
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> ActualizarProveedor(Guid id, [FromBody] ProveedorActualizarDto dto)
    {
        // Validar el DTO
        var (esValido, errores) = ValidacionService.ValidarProveedorActualizacion(dto);
        if (!esValido)
        {
            return BadRequest(new { mensaje = "Datos de entrada inválidos", errores });
        }

        var proveedor = await _db.Proveedores.FindAsync(id);
        if (proveedor == null)
        {
            return NotFound(new { mensaje = "Proveedor no encontrado" });
        }

        // Verificar si ya existe otro proveedor con el mismo ID tributario
        var proveedorExistente = await _db.Proveedores.FirstOrDefaultAsync(p => p.IdTributario == dto.IdTributario && p.Id != id);
        if (proveedorExistente != null)
        {
            return BadRequest(new { mensaje = "Ya existe otro proveedor con el ID tributario proporcionado" });
        }

        // Actualizar propiedades
        proveedor.NombreLegal = dto.NombreLegal.Trim();
        proveedor.NombreComercial = dto.NombreComercial.Trim();
        proveedor.IdTributario = dto.IdTributario.Trim();
        proveedor.Telefono = dto.Telefono?.Trim();
        proveedor.Email = dto.Email?.Trim();
        proveedor.UrlSitioWeb = dto.UrlSitioWeb?.Trim();
        proveedor.Direccion = dto.Direccion?.Trim();
        proveedor.Pais = dto.Pais.Trim();
        proveedor.FacturacionAnualUsd = dto.FacturacionAnualUsd;
        proveedor.UltimaEdicion = DateTime.UtcNow;

        try
        {
            await _db.SaveChangesAsync();
            return Ok(proveedor);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { mensaje = "Error interno del servidor al actualizar el proveedor", error = ex.Message });
        }
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> EliminarProveedor(Guid id)
    {
        var proveedor = await _db.Proveedores.FindAsync(id);
        if (proveedor == null)
        {
            return NotFound(new { mensaje = "Proveedor no encontrado" });
        }

        try
        {
            _db.Proveedores.Remove(proveedor);
            await _db.SaveChangesAsync();
            
            return Ok(new { mensaje = "Proveedor eliminado con éxito" });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { mensaje = "Error interno del servidor al eliminar el proveedor", error = ex.Message });
        }
    }

}
