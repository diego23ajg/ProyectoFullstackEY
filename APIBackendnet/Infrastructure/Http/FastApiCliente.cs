using System.Net.Http;
using System.Net.Http.Json;
using System.Threading;
using System.Threading.Tasks;
using ProyectoBackend.Domain.Modelos;

namespace ProyectoBackend.Infrastructure.Http;

public class FastApiCliente : IFastApiCliente
{
    private readonly HttpClient _httpClient;

    public FastApiCliente(HttpClient httpClient, IConfiguration configuration)
    {
        _httpClient = httpClient;

        // Configurar la BaseAddress a partir de la configuración de appsettings.json
        var urlBase = configuration["FastApi:UrlBase"] ?? "http://localhost:8000";
        _httpClient.BaseAddress = new Uri(urlBase);
    }

    
    public Task<ResultadoBusqueda?> ObtenerAsync(string ruta, string nombre, CancellationToken ct)
        => _httpClient.GetFromJsonAsync<ResultadoBusqueda>($"{ruta}?entidad={Uri.EscapeDataString(nombre)}", ct);

    public Task<ResultadoBusqueda?> BuscarWorldBankAsync(string nombre, CancellationToken ct)
        => ObtenerAsync("/scrape/worldbank", nombre, ct);

    public Task<ResultadoBusqueda?> BuscarOfacAsync(string nombre, CancellationToken ct)
        => ObtenerAsync("/scrape/ofac", nombre, ct);

    public Task<ResultadoBusqueda?> BuscarOffshoreAsync(string nombre, CancellationToken ct)
        => ObtenerAsync("/scrape/offshoreleaks", nombre, ct);
}
