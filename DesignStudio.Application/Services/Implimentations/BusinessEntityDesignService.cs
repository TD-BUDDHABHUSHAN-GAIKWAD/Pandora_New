using DesignStudio.Application.DTO;
using DesignStudio.Application.Services.Interfaces;
using DesignStudio.Domain.Common;
using DesignStudio.Domain.Entities;
using DesignStudio.Persistence.Repositeries.Interfaces;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq.Expressions;
using System.Text;
using System.Text.Json;

namespace DesignStudio.Application.Services.Implimentations
{
    public class BusinessEntityDesignService : IBusinessEntityDesignService
    {
        private readonly IGenericRepository<BusinessEntityDesign> repo;
        public BusinessEntityDesignService(IGenericRepository<BusinessEntityDesign> repo)
        {
            this.repo = repo;
        }

        public async Task<BusinessEntityDesign> AddAsync(BusinessEntityDesign businessentity, CancellationToken ct = default)
        {
            await repo.AddAsync(businessentity, ct);

            await repo.SaveChnagesAsync(ct); 

            return businessentity;
        }
        public async Task<IEnumerable<BusinessEntityDesignDTO>> GetAllAsync(CancellationToken ct = default)
        {
            var entities = await repo.GetAllAsync();

            return entities.Select(x => new BusinessEntityDesignDTO
            {
                Id = x.ID,
                Name = x.Name,
                DesignJson = x.DesignJson,
                JsonData = x.JsonData,
                SearchJson = x.SearchJson,
                RelationJson = x.RelationJson,
                RepostJson = x.RepostJson,
                RuleJson = x.RuleJson,
                EffectiveDate = x.EffectiveDate,
                Type = x.Type,
                Category = x.Category,
                Status = x.Status,
                TermDate = x.TermDate,
                TermReason = x.TermReason,
                WorkFlow = x.WorkFlow,
                IsTemplate = x.IsTemplate,
                VersionNumber = x.VersionNumber,
                IsAnchor = x.IsAnchor
            });

        }
      
        public async Task<PageResult<BusinessEntityDesign>> GetPagedAsync(
            int page,
            int pageSize,
            CancellationToken ct = default)
        {
            return await repo.GetPagedAsync(page, pageSize, ct);
        }
    }  
}
