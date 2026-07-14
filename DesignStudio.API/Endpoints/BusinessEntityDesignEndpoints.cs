using DesignStudio.Application.DTO;
using DesignStudio.Application.Services.Interfaces;
using DesignStudio.Domain.Entities;
using Microsoft.AspNetCore.Mvc;

namespace DesignStudio.API.Endpoints
{
    public static class BusinessEntityEndpoints
    {
       public static IEndpointRouteBuilder MapBusinessEntityEndpoints(this IEndpointRouteBuilder app)
        {
            var group = app.MapGroup("/api/business-entites")
                .WithTags("Business Entities");
            //Get All
            group.MapGet("/GetAll", async (
                [FromServices] IBusinessEntityDesignService service,
                 CancellationToken ct) =>
            {
                var result = await service.GetAllAsync(ct);
                return Results.Ok(result);
            });


            // Create
            group.MapPost("/Add", async (
                BusinessEntityDesign businessentity,
                [FromServices] IBusinessEntityDesignService service,
                CancellationToken ct) =>
            {
                var created = await service.AddAsync(businessentity, ct);
                return Results.Created($"/api/business-entities/{created.ID}", created);
            });

            // Update
           
            group.MapGet("/GetAllPages", async (
                [FromQuery] int page,
                [FromQuery] int pageSize,
                [FromServices] IBusinessEntityDesignService service,
                CancellationToken ct) =>
            {
             var result = await service.GetPagedAsync(page,pageSize, ct);
                return Results.Ok(result);
            });





            return app;
        }


    }
}

