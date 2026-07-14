using System.Collections.Generic;
using System.Threading.Tasks;
using DesignStudio.Application.DTOs;

namespace DesignStudio.Application.Interfaces
{
    public interface IEntityDesignService
    {
        Task<IEnumerable<EntityDesignDto>> GetAllDesignsAsync();
        Task<EntityDesignDto?> GetDesignByIdAsync(int id);
        Task<EntityDesignDto> CreateDesignAsync(CreateEntityDesignDto createDto);
        Task<EntityDesignDto> UpdateDesignAsync(int id, UpdateEntityDesignDto updateDto);
        Task<EntityDesignDto> TerminateDesignAsync(int id);
        Task DeleteDesignAsync(int id);
    }
}

