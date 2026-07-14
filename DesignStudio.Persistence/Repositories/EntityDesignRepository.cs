using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using DesignStudio.Application.Interfaces;
using DesignStudio.Domain.Entities;
using DesignStudio.Persistence.Context;

namespace DesignStudio.Persistence.Repositories
{
    public class EntityDesignRepository : IEntityDesignRepository
    {
        private readonly InsuranceDbContext _dbContext;

        public EntityDesignRepository(InsuranceDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        public async Task<IEnumerable<EntityDesign>> GetAllAsync()
        {
            return await _dbContext.EntityDesigns.ToListAsync();
        }

        public async Task<EntityDesign?> GetByIdAsync(int id)
        {
            return await _dbContext.EntityDesigns.FindAsync(id);
        }

        public async Task<EntityDesign> AddAsync(EntityDesign entity)
        {
            await _dbContext.EntityDesigns.AddAsync(entity);
            await _dbContext.SaveChangesAsync();
            return entity;
        }

        public async System.Threading.Tasks.Task UpdateAsync(EntityDesign entity)
        {
            _dbContext.EntityDesigns.Update(entity);
            await _dbContext.SaveChangesAsync();
        }

        public async System.Threading.Tasks.Task DeleteAsync(EntityDesign entity)
        {
            _dbContext.EntityDesigns.Remove(entity);
            await _dbContext.SaveChangesAsync();
        }
    }
}

