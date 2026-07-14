using DesignStudio.Application.Services.Implimentations;
using DesignStudio.Application.Services.Interfaces;
using DesignStudio.Persistence.DataContext;
using DesignStudio.Persistence.Repositeries.Implimentations;
using DesignStudio.Persistence.Repositeries.Interfaces;
using Microsoft.EntityFrameworkCore;
using DesignStudio.API.Endpoints;

var builder = WebApplication.CreateBuilder(args);

// =====================
// SERVICES CONFIGURATION
// =====================

// DB Context
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));

// DI
builder.Services.AddScoped(typeof(IGenericRepository<>), typeof(GenericRepository<>));
builder.Services.AddScoped<IBusinessEntityDesignService, BusinessEntityDesignService>();

// Swagger
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// CORS (✅ MUST BE HERE)
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll",
        policy =>
        {
            policy.AllowAnyOrigin()
                  .AllowAnyMethod()
                  .AllowAnyHeader();
        });
});

var app = builder.Build();

// =====================
// MIDDLEWARE PIPELINE
// =====================

// Swagger
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// HTTPS
app.UseHttpsRedirection();

// CORS (✅ MUST BE BEFORE ENDPOINTS)
app.UseCors("AllowAll");

// Endpoints
app.MapBusinessEntityEndpoints();

app.Run();