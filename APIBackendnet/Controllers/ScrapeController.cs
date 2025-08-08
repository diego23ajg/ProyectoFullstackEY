using Microsoft.AspNetCore.Mvc;
using ProyectoBackend.Infrastructure.Http;  // Asegúrate de que el namespace coincida
using ProyectoBackend.Aplicacion;  // Asegúrate de que el namespace coincida

namespace ProyectoBackend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ScrapeController : ControllerBase
    {
        private readonly IFastApiCliente _fastApiCliente;

        // Inyectar el servicio de FastApiCliente
        public ScrapeController(IFastApiCliente fastApiCliente)
        {
            _fastApiCliente = fastApiCliente;
        }

        // Obtener datos de WorldBank
        [HttpGet("worldbank")]
        public async Task<IActionResult> GetWorldBankData(string entidad)
        {
            var data = await _fastApiCliente.BuscarWorldBankAsync(entidad, HttpContext.RequestAborted);
            return Ok(data);
        }

        // Obtener datos de OFAC
        [HttpGet("ofac")]
        public async Task<IActionResult> GetOfacData(string entidad)
        {
            var data = await _fastApiCliente.BuscarOfacAsync(entidad, HttpContext.RequestAborted);
            return Ok(data);
        }

        // Obtener datos de Offshore Leaks
        [HttpGet("offshoreleaks")]
        public async Task<IActionResult> GetOffshoreData(string entidad)
        {
            var data = await _fastApiCliente.BuscarOffshoreAsync(entidad, HttpContext.RequestAborted);
            return Ok(data);
        }
    }
}
