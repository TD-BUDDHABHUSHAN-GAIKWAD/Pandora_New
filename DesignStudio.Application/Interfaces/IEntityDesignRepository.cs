using System.Collections.Generic;
using System.Threading.Tasks;
using DesignStudio.Domain.Entities;

namespace DesignStudio.Application.Interfaces
{
    public interface IEntityDesignRepository
    {
        System.Threading.Tasks.Task<IEnumerable<EntityDesign>> GetAllAsync();
        System.Threading.Tasks.Task<EntityDesign?> GetByIdAsync(int id);
        System.Threading.Tasks.Task<EntityDesign> AddAsync(EntityDesign entity);
        System.Threading.Tasks.Task UpdateAsync(EntityDesign entity);
        System.Threading.Tasks.Task DeleteAsync(EntityDesign entity);
    }
}

