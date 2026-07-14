using DesignStudio.Application.Services.Implimentations;
using DesignStudio.Application.Services.Interfaces;
using DesignStudio.Persistence.DataContext;
using DesignStudio.Persistence.Repositeries.Implimentations;
using DesignStudio.Persistence.Repositeries.Interfaces;
using Microsoft.EntityFrameworkCore;
using DesignStudio.API.Endpoints;
using FluentValidation;
using AutoMapper;
using DesignStudio.Persistence.Context;
using DesignStudio.Persistence.Repositories;
using DesignStudio.Persistence;
using DesignStudio.Application.Interfaces;
using DesignStudio.Application.Services;
using DesignStudio.Application.Mappings;
using DesignStudio.Application.Validators;
using DesignStudio.API.Middleware;
using DesignStudio.Application.DTOs;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();

// DB Contexts
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(connectionString));

builder.Services.AddDbContext<InsuranceDbContext>(options =>
    options.UseNpgsql(connectionString));

// DI for generic business entities
builder.Services.AddScoped(typeof(IGenericRepository<>), typeof(GenericRepository<>));
builder.Services.AddScoped<IBusinessEntityDesignService, BusinessEntityDesignService>();

// DI for specific workflow entities
builder.Services.AddScoped<ITaskRepository, TaskRepository>();
builder.Services.AddScoped<ITaskService, TaskService>();
builder.Services.AddScoped<IEntityDesignRepository, EntityDesignRepository>();
builder.Services.AddScoped<IEntityDesignService, EntityDesignService>();

// Register AutoMapper
var mapperConfig = new AutoMapper.MapperConfiguration(cfg =>
{
    cfg.AddProfile<MappingProfile>();
});
IMapper mapper = mapperConfig.CreateMapper();
builder.Services.AddSingleton(mapper);

// Register FluentValidation Validators
builder.Services.AddValidatorsFromAssemblyContaining<CreateTaskValidator>();

// Swagger
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// CORS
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

// Exception handling middleware
app.UseMiddleware<ExceptionHandlingMiddleware>();

// Swagger UI
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

// CORS (MUST BE BEFORE ENDPOINTS/CONTROLLERS)
app.UseCors("AllowAll");

app.UseAuthorization();

// Map Endpoints & Controllers
app.MapBusinessEntityEndpoints();
app.MapControllers();

// Database Migration and Seeding
using (var scope = app.Services.CreateScope())
{
    var services = scope.ServiceProvider;
    try
    {
        var context = services.GetRequiredService<InsuranceDbContext>();
        context.Database.Migrate();
        DbInitializer.Initialize(context);
    }
    catch (Exception ex)
    {
        Console.WriteLine($"An error occurred during database migration or seeding: {ex.Message}");
    }
}

app.Run();