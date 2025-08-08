using System.Threading;
using System.Threading.Tasks;
using ProyectoBackend.Domain.Modelos;

namespace ProyectoBackend.Infrastructure.Http;

public interface IFastApiCliente
{
    Task<ResultadoBusqueda?> BuscarWorldBankAsync(string nombre, CancellationToken ct);
    Task<ResultadoBusqueda?> BuscarOfacAsync(string nombre, CancellationToken ct);
    Task<ResultadoBusqueda?> BuscarOffshoreAsync(string nombre, CancellationToken ct);
}
