using ProyectoBackend.Infrastructure.Http;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using ProyectoBackend.Domain.Modelos;

namespace ProyectoBackend.Aplicacion.Servicios;

public class ServicioScreening
{
    private readonly IFastApiCliente _cliente;

    public ServicioScreening(IFastApiCliente cliente)
    {
        _cliente = cliente;
    }

    public async Task<object> EjecutarAsync(string nombre, string[] fuentes, CancellationToken ct)
    {
        var tareas = new List<Task<ResultadoBusqueda?>>();

        foreach (var fuente in fuentes.Select(f => f.ToLowerInvariant()))
        {
            tareas.Add(fuente switch
            {
                "worldbank" => _cliente.BuscarWorldBankAsync(nombre, ct),
                "ofac" => _cliente.BuscarOfacAsync(nombre, ct),
                "offshore" or "offshoreleaks" => _cliente.BuscarOffshoreAsync(nombre, ct),
                _ => Task.FromResult<ResultadoBusqueda?>(new ResultadoBusqueda { Fuente = $"Fuente desconocida: {fuente}" })
            });
        }

        var resultados = await Task.WhenAll(tareas);
        var resultadosFiltrados = resultados.Where(r => r != null).ToList();
        var total = resultadosFiltrados.Sum(r => r?.TotalResultados ?? 0);

        return new { totalHits = total, items = resultadosFiltrados };
    }
}
