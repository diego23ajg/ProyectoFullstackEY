using Microsoft.EntityFrameworkCore;
using ProyectoBackend.Domain.Entidades;

namespace ProyectoBackend.Infrastructure.Persistencia;

public class AppDbContext(DbContextOptions<AppDbContext> options)
    : DbContext(options)
{
    public DbSet<Proveedor> Proveedores { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Proveedor>()
            .HasIndex(p => p.IdTributario)
            .IsUnique();  // Asegura que el IdTributario sea único

        modelBuilder.Entity<Proveedor>()
            .Property(p => p.FacturacionAnualUsd)
            .HasColumnType("decimal(18,2)");  // Tipo de dato para la facturación anual

        modelBuilder.Entity<Proveedor>()
            .HasIndex(p => p.UltimaEdicion);  // Índice para ordenar por fecha de última edición
    }
}
