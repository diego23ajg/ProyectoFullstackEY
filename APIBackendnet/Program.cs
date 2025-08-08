using ProyectoBackend.Infrastructure.Http;
using ProyectoBackend.Infrastructure.Persistencia;
using ProyectoBackend.Aplicacion.Servicios;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.RateLimiting;
using Polly;
using System.Net.Http;
using System.Threading.RateLimiting;
using Microsoft.OpenApi.Models;  


var builder = WebApplication.CreateBuilder(args);

// Configuración desde appsettings.json
var cfg = builder.Configuration;

// Conexión a la base de datos SQL Server
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(cfg.GetConnectionString("DefaultConnection")));

builder.Services.AddScoped<DatabaseService>();

// Configuración de Swagger
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    // Añadir la definición de la API Key para Swagger
    c.AddSecurityDefinition("ApiKey", new OpenApiSecurityScheme
    {
        In = ParameterLocation.Header,
        Name = "X-API-KEY",
        Type = SecuritySchemeType.ApiKey,
        Description = "API Key para autorización"
    });

    c.AddSecurityRequirement(new OpenApiSecurityRequirement
    {
        {
            new OpenApiSecurityScheme
            {
                Reference = new OpenApiReference
                {
                    Type = ReferenceType.SecurityScheme,
                    Id = "ApiKey"
                }
            },
            new string[] {}
        }
    });
});

// Habilitar CORS para la conexión con React
builder.Services.AddCors(o =>
    o.AddPolicy("PermitirFrontend", p => p
        .AllowAnyHeader()
        .AllowAnyMethod()
        .WithOrigins("http://localhost:3000", "http://localhost:5173")
    )
);

// Configuración de HttpClient para conectarse con FastAPI
builder.Services.AddHttpClient<IFastApiCliente, FastApiCliente>(http =>
{
    http.BaseAddress = new Uri(cfg["FastApi:UrlBase"]!);
    http.Timeout = TimeSpan.FromSeconds(20);
})
.AddPolicyHandler(Policy.TimeoutAsync<HttpResponseMessage>(10))
.AddTransientHttpErrorPolicy(p => p.WaitAndRetryAsync(3, i => TimeSpan.FromMilliseconds(200 * i)));

// Registra el cliente de FastAPI
builder.Services.AddScoped<IFastApiCliente, FastApiCliente>();

// Servicios del backend
builder.Services.AddScoped<ServicioScreening>();

// Controladores
builder.Services.AddControllers();

// Rate limiting: 20 solicitudes por minuto
builder.Services.AddRateLimiter(options =>
{
    options.AddFixedWindowLimiter(policyName: "fijo", config =>
    {
        config.PermitLimit = 20;
        config.Window = TimeSpan.FromMinutes(1);
        config.QueueProcessingOrder = QueueProcessingOrder.OldestFirst;
        config.QueueLimit = 0;
    });
});

var app = builder.Build();

// Verificar la conexión al inicio de la aplicación
using (var scope = app.Services.CreateScope())  // Crear un alcance (scope)
{
    var dbService = scope.ServiceProvider.GetRequiredService<DatabaseService>();  // Obtener el servicio dentro del scope
    await dbService.TestConnectionAsync();  // Llamar al método que prueba la conexión
}





// Swagger solo en desarrollo
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// Habilitar CORS
app.UseCors("PermitirFrontend");

// Autenticación simple por API Key
app.Use(async (context, next) =>
{
    var ruta = context.Request.Path.Value?.ToLowerInvariant() ?? string.Empty;
    if (ruta.StartsWith("/swagger") || ruta.StartsWith("/health"))
    {
        await next();
        return;
    }

    var claveProporcionada = context.Request.Headers["X-API-KEY"].FirstOrDefault();
    var claveEsperada = cfg["Autenticacion:ApiKey"];

    if (!string.IsNullOrWhiteSpace(claveEsperada) && claveProporcionada != claveEsperada)
    {
        context.Response.StatusCode = StatusCodes.Status401Unauthorized;
        await context.Response.WriteAsJsonAsync(new { mensaje = "No autorizado" });
        return;
    }

    await next();
});

// Aplicar Rate Limiting
app.UseRateLimiter();

// Rutas de los controladores
app.MapControllers();

// Ruta de prueba
app.MapGet("/health", () => Results.Ok(new { estado = "OK" }));

app.Run();
