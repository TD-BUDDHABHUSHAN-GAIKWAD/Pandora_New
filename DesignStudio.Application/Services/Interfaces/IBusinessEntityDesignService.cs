using DesignStudio.Application.DTO;
using DesignStudio.Domain.Common;
using DesignStudio.Domain.Entities;
using DesignStudio.Persistence.Repositeries.Implimentations;
using System;
using System.Collections.Generic;
using System.Linq.Expressions;
using System.Text;

namespace DesignStudio.Application.Services.Interfaces
{
    public interface IBusinessEntityDesignService
    {
        public Task<IEnumerable<BusinessEntityDesignDTO>> GetAllAsync(CancellationToken ct = default);

        //public Task<BusinessEntityDesign?> GetByIdAsync(int id, CancellationToken ct =default);
        public Task<BusinessEntityDesign> AddAsync(BusinessEntityDesign businessentity, CancellationToken ct =default);
        public Task<PageResult<BusinessEntityDesign>> GetPagedAsync( int page, int pageSize,CancellationToken ct);

        //public Task<bool> UpdateAsync(int id , BusinessEntityDesignDTO dto , CancellationToken ct = default);
        //public Task<bool> DeleteAsync(int id, CancellationToken ct = default);

    }
}
