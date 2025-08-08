using Microsoft.EntityFrameworkCore;
using System;
using System.Threading.Tasks;
using ProyectoBackend.Infrastructure.Persistencia;

namespace ProyectoBackend.Infrastructure.Persistencia
{
    public class DatabaseService
    {
        private readonly AppDbContext  _context;

        // Constructor para inyectar el DbContext
        public DatabaseService(AppDbContext  context)
        {
            _context = context;
        }

        // Método para probar la conexión a la base de datos
        public async Task TestConnectionAsync()
        {
            try
            {
                // Realiza una consulta simple para contar registros (por ejemplo, de la tabla 'Proveedores')
                var count = await _context.Proveedores.CountAsync(); 
                Console.WriteLine($"Conexión exitosa. Se encontraron {count} proveedores.");
            }
            catch (Exception ex)
            {
                
                Console.WriteLine($"Error al conectar a la base de datos: {ex.Message}");
            }
        }
    }
}
